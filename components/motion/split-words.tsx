/**
 * Splits a heading into words that rise out of clipping masks on load, in CSS only,
 * so the text is in the HTML and paints without waiting for JavaScript.
 * The words keep their spaces, so the heading's text reads as the plain sentence.
 */
export function SplitWords({ text }: { text: string }) {
  const words = text.split(" ");
  return words.map((w, i) => (
    <span key={i}>
      <span className="word-mask">
        <span style={{ "--i": i } as React.CSSProperties}>{w}</span>
      </span>
      {i < words.length - 1 ? " " : null}
    </span>
  ));
}
