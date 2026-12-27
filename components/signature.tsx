// Teresa’s handwriting, traced from the ink in their own file. First and last name only, on purpose, because
// the full signature should not be on a public site. The drawing is its own file, so it is only sent once.
export function Signature({ width }: { width: number }) {
  return (
    <svg viewBox="0 0 578 210" width={width} height={(width * 210) / 578} role="img" aria-label="Teresa Yeh, handwritten">
      <use href="/signature.svg#ink" />
    </svg>
  );
}
