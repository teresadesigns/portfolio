import { ViewTransition, type ReactNode } from "react";

/** A project’s colored panel. When you open the project, the panel grows into the top of its page. */
export function Panel({ href, children }: { href: string; children: ReactNode }) {
  return (
    <ViewTransition name={`panel-${href.split("/").pop()}`} share="open" default="none">
      {children}
    </ViewTransition>
  );
}
