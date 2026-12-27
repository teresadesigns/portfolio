"use client";

import { useState } from "react";

// The app really asks this after someone goes over budget. Nothing typed here is saved or sent.
export function Overspent() {
  const [text, setText] = useState("");
  return (
    <div className="loud ask">
      <label htmlFor="overspent">I overspent because</label>
      <input id="overspent" value={text} onChange={(e) => setText(e.target.value)} maxLength={40} autoComplete="off" placeholder="my family visited" />
      <p aria-live="polite">{text.trim().length > 2 ? "It’s okay, life happens." : "Type a reason, like in the app."}</p>
    </div>
  );
}
