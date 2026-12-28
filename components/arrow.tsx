/** One arrow for the whole site. The font has none, so every computer would draw its own. */
export function Arrow({ out }: { out?: boolean }) {
  return (
    <svg className={out ? "arrow out" : "arrow"} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
      <path d="M3 12h18m-7-7 7 7-7 7" />
    </svg>
  );
}
