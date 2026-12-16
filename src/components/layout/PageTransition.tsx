import { ViewTransition, type ReactNode } from "react";

/** Wraps each page so navigations wipe the new page in (see globals.css). */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
