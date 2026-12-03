/**
 * Chapter marker: the numeral, the eyebrow and the section title.
 * It lives in the sticky left column of a section on wide screens,
 * so the chapter stays with you while its content scrolls past.
 */
export default function Chapter({ n, label, title, lede }) {
  return (
    <div className="chapter">
      <span className="chapter-num" aria-hidden="true">{n}</span>
      <p className="eyebrow chapter-label">{label}</p>
      <h2 className="section-title chapter-title">{title}</h2>
      {lede ? <p className="section-lede chapter-lede">{lede}</p> : null}
    </div>
  );
}
