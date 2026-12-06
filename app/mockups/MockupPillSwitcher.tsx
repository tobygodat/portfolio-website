"use client";

import { Fragment, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

type MockupRoute = {
  href: string;
  key: string;
  fullLabel: string;
  shortLabel: string;
  ariaLabel: string;
};

const ROUTES: MockupRoute[] = [
  {
    href: "/mockups",
    key: "0",
    fullLabel: "Index",
    shortLabel: "Hub",
    ariaLabel: "Mockup index (shortcut 0)",
  },
  {
    href: "/mockups/sublime",
    key: "1",
    fullLabel: "1 · Sublime",
    shortLabel: "1",
    ariaLabel: "Direction 1: Sublime (shortcut 1)",
  },
  {
    href: "/mockups/circuits",
    key: "2",
    fullLabel: "2 · Circuits",
    shortLabel: "2",
    ariaLabel: "Direction 2: Circuits (shortcut 2)",
  },
  {
    href: "/mockups/dialectic",
    key: "3",
    fullLabel: "3 · Dialectic",
    shortLabel: "3",
    ariaLabel: "Direction 3: Dialectic (shortcut 3)",
  },
];

function isEditableElement(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  if (target.isContentEditable) {
    return true;
  }
  const tag = target.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") {
    return true;
  }
  return Boolean(target.closest("input, textarea, select, [contenteditable='true']"));
}

function normalizePath(pathname: string): string {
  if (pathname.length > 1 && pathname.endsWith("/")) {
    return pathname.slice(0, -1);
  }
  return pathname;
}

export function MockupPillSwitcher() {
  const pathname = normalizePath(usePathname() ?? "/mockups");
  const router = useRouter();

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.defaultPrevented || e.repeat || e.metaKey || e.ctrlKey || e.altKey) {
        return;
      }
      if (isEditableElement(e.target)) {
        return;
      }
      if (document.querySelector("dialog[open]")) {
        return;
      }

      const targetRoute = ROUTES.find((route) => route.key === e.key);
      if (!targetRoute) {
        return;
      }
      if (pathname === targetRoute.href) {
        return;
      }
      e.preventDefault();
      router.push(targetRoute.href);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pathname, router]);

  return (
    <nav className="mpill-nav" aria-label="Mockup switcher">
      <ul className="mpill-list">
        {ROUTES.map((route, index) => {
          const isActive = pathname === route.href;
          return (
            <Fragment key={route.href}>
              {index === 1 && <li className="mpill-divider" aria-hidden="true" />}
              {index > 0 && (
                <li className="mpill-mobile-dot" aria-hidden="true">
                  ·
                </li>
              )}
              <li className="mpill-item">
                <Link
                  href={route.href}
                  className="mpill-link"
                  aria-current={isActive ? "page" : undefined}
                  aria-label={route.ariaLabel}
                >
                  <span className="mpill-label-full">{route.fullLabel}</span>
                  <span className="mpill-label-short">{route.shortLabel}</span>
                </Link>
              </li>
            </Fragment>
          );
        })}
      </ul>
    </nav>
  );
}
