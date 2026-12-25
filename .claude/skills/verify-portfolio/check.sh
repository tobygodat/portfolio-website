#!/usr/bin/env bash
# Drives the home page on a running worker preview and prints PASS/FAIL per check.
# Usage: check.sh [url] [evidence dir]. Exits 1 if any check fails.
set -uo pipefail

URL=${1:-http://localhost:8787}
OUT=${2:-.verify/$(date +%Y%m%d-%H%M%S)}
# Update these when the projects change: "Group: Name, Name | Group: Name".
EXPECT='Personal projects: Fiada, Inkling, Keystone, Stilltype | Built for teams: SLSG ID, vidaRPM'
SHOTS=' Fiada Inkling Keystone Stilltype '

export AGENT_BROWSER_DEFAULT_TIMEOUT=5000
SESSION=verify-portfolio-$$
ab() { agent-browser --session "$SESSION" "$@"; }
parts=$(mktemp -d)
trap 'rm -rf "$parts"' EXIT
mkdir -p "$OUT" && OUT=$(cd "$OUT" && pwd)
exec > >(tee "$OUT/check.log") 2>&1
fails=0

# check NAME JS: JS returns true to pass, or a string saying what is wrong. Waits up to 5s for true.
check() {
  if ab wait --fn "($2) === true" >/dev/null 2>&1; then
    echo "PASS $1"
  else
    echo "FAIL $1: $(ab eval "$2" 2>&1 | tr '\n' ' ')"
    fails=$((fails + 1))
  fi
}
# agent-browser reads a relative path that starts with "." as a selector, so OUT is absolute.
shot() { ab screenshot "$@" >/dev/null && [ -s "${@: -1}" ] || { echo "FAIL screenshot ${@: -1} not saved"; fails=$((fails + 1)); }; }

echo "url $URL, evidence $OUT"
headers=$(curl -sS -D - -o "$OUT/index.html" "$URL/")
for h in 'HTTP/1.1 200' 'x-nextjs-prerender: 1' 'x-opennext-cache: HIT'; do
  if grep -qi "^$h" <<<"$headers"; then echo "PASS / served static: $h"; else echo "FAIL / served static: no $h"; fails=$((fails + 1)); fi
done
if [ -f .next/BUILD_ID ] && grep -qF -- "$(cat .next/BUILD_ID)" "$OUT/index.html"; then
  echo "PASS serves this checkout's build"
else
  echo "FAIL serves this checkout's build: BUILD_ID not in the page"; fails=$((fails + 1))
fi
[ "$fails" -eq 0 ] || { echo "doctor failed, not driving this instance"; exit 1; }

NO_SIDEWAYS="document.documentElement.scrollWidth <= innerWidth || 'page is ' + document.documentElement.scrollWidth + 'px wide in a ' + innerWidth + 'px viewport'"

# drive THEME WIDTH: every check for one theme and width, in a browser session of its own.
drive() {
    local theme=$1 width=$2 tag="$1 $2" first=1
    SESSION=$SESSION-$theme-$width
    trap 'ab close >/dev/null 2>&1' EXIT
    look() { ab set viewport "$width" "$([ "$width" = 390 ] && echo 844 || echo 800)" >/dev/null; ab set media "$theme" reduced-motion >/dev/null; }
    look
    ab open "$URL/" >/dev/null
    check "$tag theme" "document.documentElement.dataset.theme === '$theme' || 'data-theme is ' + document.documentElement.dataset.theme"
    check "$tag hero" "(() => {
      const links = [...document.querySelectorAll('.hero a')].map(a => a.textContent + ' ' + a.getAttribute('href'));
      return document.querySelector('h1')?.textContent === 'Toby Godat' && !!document.querySelector('.headline')?.textContent.trim()
        && links.some(l => l.startsWith('Reach out mailto:')) && links.includes('See projects #projects') || 'hero shows ' + links.join(', ');
    })()"
    check "$tag project groups" "(() => {
      const got = [...document.querySelectorAll('#projects .group')].map(g => g.querySelector('.group-title').textContent + ': '
        + [...g.querySelectorAll('.tile-name button')].map(b => b.textContent).join(', ')).join(' | ');
      return got === '$EXPECT' || 'grid shows ' + got;
    })()"
    check "$tag work and school" "['work', 'school'].every(id => document.querySelector('#' + id + ' h2')?.textContent.toLowerCase() === id
      && document.querySelectorAll('#' + id + ' .entry').length > 0) || 'a column or its entries are missing'"
    check "$tag no sideways scroll" "$NO_SIDEWAYS"
    shot --full "$OUT/$theme-$width-page.png"

    IFS=',' read -ra names <<<"$(sed -E 's/ \| /,/g; s/[^:,]+: //g; s/, /,/g' <<<"$EXPECT")"
    for name in "${names[@]}"; do
      # Once agent-browser 0.41 has pressed Escape, every mouse move in that tab takes 5 s. A new tab is quick,
      # but starts at its own size and theme.
      [ -n "$first" ] || { ab tab new "$URL/" >/dev/null; look; }
      first=
      # agent-browser's click refuses the tile button: its own ::after covers the tile. Click the drawing like a user.
      xy=$(ab eval "(() => {
        const w = [...document.querySelectorAll('.tile')].find(t => t.querySelector('.tile-name button')?.textContent === '$name')?.querySelector('.tile-well');
        if (!w) return '';
        w.scrollIntoView({ block: 'center', behavior: 'instant' });
        const r = w.getBoundingClientRect();
        return Math.round(r.x + r.width / 2) + ' ' + Math.round(r.y + r.height / 2);
      })()" | tr -d '"')
      [ -n "$xy" ] && ab mouse move $xy >/dev/null && ab mouse down left >/dev/null && ab mouse up left >/dev/null
      check "$tag $name dialog opens" "document.querySelector('dialog')?.open && document.getElementById('sheet-title')?.textContent === '$name' || 'no open dialog titled $name'"
      if [[ "$SHOTS" == *" $name "* ]]; then
        check "$tag $name screenshot loads" "(() => {
          const i = document.querySelector('dialog[open] .sheet-shot img');
          return !!i && i.complete && i.naturalWidth > 0 && i.currentSrc.endsWith('-$theme.avif') || 'img ' + (i ? i.currentSrc + ' naturalWidth ' + i.naturalWidth : 'missing');
        })()"
      fi
      check "$tag $name close button visible" "(() => {
        const c = document.querySelector('dialog[open] button[aria-label=Close]');
        if (!c) return 'no Close button';
        const r = c.getBoundingClientRect(), hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
        return r.width >= 24 && r.height >= 24 && (hit === c || c.contains(hit)) || 'Close button is ' + Math.round(r.width) + 'x' + Math.round(r.height) + ' and the point hits ' + hit?.tagName;
      })()"
      check "$tag $name dialog fits" "(() => {
        const d = document.querySelector('dialog'), r = d.getBoundingClientRect();
        if (!d.open) return 'dialog is closed';
        if (innerWidth !== $width || document.documentElement.dataset.theme !== '$theme') return 'page is ' + innerWidth + 'px wide in ' + document.documentElement.dataset.theme;
        if (r.left < 0 || r.right > innerWidth || d.scrollWidth > d.clientWidth) return 'dialog spans ' + Math.round(r.left) + '..' + Math.round(r.right) + ', scrollWidth ' + d.scrollWidth;
        return $NO_SIDEWAYS;
      })()"
      shot "$OUT/$theme-$width-$(tr 'A-Z ' 'a-z-' <<<"$name").png"
      ab press Escape >/dev/null
      check "$tag $name Esc closes, focus returns" "!document.querySelector('dialog').open && document.activeElement?.textContent === '$name' || 'open ' + document.querySelector('dialog').open + ', focus on ' + document.activeElement?.outerHTML.slice(0, 60)"
    done

    errors=$(ab errors 2>&1)
    if [ -z "$errors" ]; then echo "PASS $tag no page errors"; else echo "FAIL $tag page errors: $errors"; fails=$((fails + 1)); fi
    ab errors --clear >/dev/null
    echo "END $tag"
}

# The four pairs share nothing, so they run side by side. Their results print in a fixed order.
for theme in light dark; do
  for width in 1280 390; do
    (drive "$theme" "$width") >"$parts/$theme $width" 2>&1 &
  done
done
wait
for part in 'light 1280' 'light 390' 'dark 1280' 'dark 390'; do
  grep -v '^END ' "$parts/$part"
  failed=$(grep -c '^FAIL' "$parts/$part")
  fails=$((fails + failed))
  grep -qx "END $part" "$parts/$part" || { echo "FAIL $part stopped early"; fails=$((fails + 1)); }
done

# The footer pill: light to dark, saved across a reload.
trap 'ab close >/dev/null 2>&1; rm -rf "$parts"' EXIT
ab set media light >/dev/null
ab open "$URL/" >/dev/null
ab find role button click --name 'Switch to dark theme' >/dev/null
ab reload >/dev/null
check "theme pill switches and saves" "document.documentElement.dataset.theme === 'dark' && localStorage.getItem('theme') === 'dark' || 'data-theme ' + document.documentElement.dataset.theme + ', saved ' + localStorage.getItem('theme')"

echo "$fails failed; evidence in $OUT"
[ "$fails" -eq 0 ]
