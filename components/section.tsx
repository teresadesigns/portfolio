import { ReactNode } from "react";

// Numbered section in the style of the Pebble prototype: a blue rule,
// a narrow label column on the left and the content on the right.
export function Section({
  label,
  num,
  id,
  children,
}: {
  label: string;
  num?: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="sec">
      <div className="sec-lab">
        <div className="q">{label}</div>
        {num && <div className="num">{num}</div>}
      </div>
      <div className="sec-body">{children}</div>
    </section>
  );
}

export function MetaRow({ items }: { items: string[] }) {
  return (
    <div className="meta-row">
      {items.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}

export function PageHeader({ meta, title, lede }: { meta: string[]; title: string; lede?: ReactNode }) {
  return (
    <header>
      <MetaRow items={meta} />
      <h1 className="page-title">{title}</h1>
      {lede && <p className="sec-text" style={{ marginTop: 0, maxWidth: "600px" }}>{lede}</p>}
    </header>
  );
}
