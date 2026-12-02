// Reveals text letter by letter (used for the couple's names)
export default function SplitText({ text, delay = 0, step = 70, className = '' }) {
  return (
    <span className={`split ${className}`} aria-label={text}>
      {[...text].map((ch, i) => (
        <span key={i} aria-hidden="true" className="split__ch"
          style={{ animationDelay: `${delay + i * step}ms` }}>
          {ch === ' ' ? ' ' : ch}
        </span>
      ))}
    </span>
  );
}