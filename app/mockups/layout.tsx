import type { ReactNode } from "react";
import { MockupPillSwitcher } from "./MockupPillSwitcher";
import "./hub.css";

export default function MockupsLayout({ children }: { children: ReactNode }) {
  return (
    <div data-mockup-bleed="">
      {children}
      <MockupPillSwitcher />
    </div>
  );
}
