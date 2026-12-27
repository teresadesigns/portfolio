"use client";

/**
 * Switches between light and dark. The first visit follows the system. A choice made here is remembered, and
 * the script in app/layout.tsx applies it before the first paint. Both icons are always here, and tokens.css
 * shows the right one, so the icon never changes after the page loads.
 */
export function ThemeToggle() {
  const toggle = () => {
    const root = document.documentElement;
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    const next = dark ? "light" : "dark";
    // Without this, every hover color fades on its own time and the page changes in pieces.
    root.dataset.switching = "";
    root.dataset.theme = next;
    void root.offsetHeight;
    requestAnimationFrame(() => delete root.dataset.switching);
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  const line = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;
  return (
    <button type="button" onClick={toggle} className="theme-toggle" aria-label="Switch between light and dark" title="Switch between light and dark">
      <svg className="sun" {...line}>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
      <svg className="moon" {...line}>
        <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
      </svg>
    </button>
  );
}
