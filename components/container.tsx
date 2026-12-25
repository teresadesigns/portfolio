import { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  size?: "default" | "wide";
  className?: string;
  /** Add the page side padding (for pages that do not use padded <section>s). */
  padded?: boolean;
};

export function Container({ children, size = "default", className = "", padded = false }: ContainerProps) {
  const maxWidth = size === "wide" ? "var(--content-width-wide)" : "var(--content-width)";

  return (
    <div
      style={{
        maxWidth: padded ? `calc(${maxWidth} + 2 * var(--page-padding-x))` : maxWidth,
        marginLeft: "auto",
        marginRight: "auto",
        width: "100%",
        ...(padded && { paddingLeft: "var(--page-padding-x)", paddingRight: "var(--page-padding-x)" }),
      }}
      className={className}
    >
      {children}
    </div>
  );
}
