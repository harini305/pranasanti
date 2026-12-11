// Splits a heading into words, each inside a mask, for the word-rise reveal.
export default function Words({ children }) {
  const words = String(children).split(' ');
  return words.map((w, i) => (
    <span key={i}>
      <span className="rw">
        <span className="rw__in" style={{ '--i': i }}>{w}</span>
      </span>
      {i < words.length - 1 ? ' ' : null}
    </span>
  ));
}
