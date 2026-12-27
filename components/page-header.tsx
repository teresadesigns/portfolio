import type { ReactNode } from "react";

/** The top of a page that is a list, like Work, Reading and Playground. */
export function PageHeader({ title, lede }: { title: string; lede?: ReactNode }) {
  return (
    <header className="page-top">
      <h1>{title}</h1>
      {lede && <p>{lede}</p>}
    </header>
  );
}
