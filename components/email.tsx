"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Arrow } from "@/components/arrow";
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

/** The empty wall in the drawing on the homepage. It stands for the next problem, and it writes to Teresa. */
export function NextWall() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 8000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copy = () => navigator.clipboard?.writeText(EMAIL).then(() => setCopied(true), () => {});

  return (
    <>
      <a href={`mailto:${EMAIL}`} onClick={copy} className="wall wall-next" data-tone="lilac" data-copied={copied || undefined}>
        <span>What’s in your users’ way?</span>
        <div>
          <small>{copied ? "My email address is copied" : "Let’s find out together"}</small>
          <b>Let’s connect <Arrow out /></b>
        </div>
      </a>
      <i role="status" className="sr-only">{copied ? "My email address is copied" : ""}</i>
    </>
  );
}
