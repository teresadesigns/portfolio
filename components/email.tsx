"use client";

import { useEffect, useState, type ReactNode } from "react";
import { EMAIL } from "@/lib/seo";

/**
 * A link that writes to Teresa. Without a mail app on the computer such a link does nothing, so a click
 * also copies the address and says it. With children the message comes under them, without them it takes
 * the place of the address for a moment.
 */
export function Email({ children }: { children?: ReactNode }) {
  const [says, setSays] = useState("");

  useEffect(() => {
    if (!says) return;
    const timer = window.setTimeout(() => setSays(""), children ? 8000 : 2500);
    return () => window.clearTimeout(timer);
  }, [says, children]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setSays(children ? "My email address is copied, just paste it." : "Email address copied");
    } catch {
      if (children) setSays(`My email address is ${EMAIL}`);
    }
  };

  return (
    <>
      <a href={`mailto:${EMAIL}`} onClick={copy}>{children ?? (says || EMAIL)}</a>
      <span role="status" className={children ? "email-says" : "sr-only"}>{says}</span>
    </>
  );
}
