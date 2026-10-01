import type { ReactNode } from "react";

// A template re-mounts on every navigation, so the CSS `page-enter` animation
// replays: each page comes up out of black like stage lights (≤400ms).
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
