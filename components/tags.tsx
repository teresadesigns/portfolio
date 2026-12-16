export function Tags({ items }: { items: string[] }) {
  return (
    <ul
      className="tags"
      aria-label="Methods and skills"
      style={{ display: "flex", flexWrap: "wrap", gap: "6px", listStyle: "none", padding: 0, margin: "12px 0 0" }}
    >
      {items.map((t) => (
        <li
          key={t}
          style={{
            fontSize: "12px",
            lineHeight: 1,
            padding: "6px 10px",
            border: "1px solid var(--border)",
            borderRadius: "999px",
            color: "var(--foreground-muted)",
            whiteSpace: "nowrap",
          }}
        >
          {t}
        </li>
      ))}
    </ul>
  );
}
