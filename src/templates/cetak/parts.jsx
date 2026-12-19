/* Small pieces several sections share: big print headings, numbered tags, the
   endless bands and the ink classes. */
import { S, pad, cx } from "../../kit";

/* The four print inks (see template.css: .k1 … .k4). */
export const INKS = ["k1", "k2", "k3", "k4"];

/* The first year in the experience list, for the stamp on the hero print. */
export const firstYear = (() => {
  const y = (S.experience || []).map((x) => parseInt(x.start, 10)).filter((n) => n > 1900);
  return y.length ? String(Math.min(...y)) : "";
})();

/* Section numbers follow the sections that are actually on the page. */
const hasSkills = (S.skills || []).length > 0;
const hasXp = (S.experience || []).length > 0;
export const NUM = { work: 1, about: 2, skills: 3, xp: hasSkills ? 4 : 3, contact: 3 + (hasSkills ? 1 : 0) + (hasXp ? 1 : 0) };

/* A heading in big print; words wrapped for splitIn(). `mark` puts the last word on yellow. */
export function Big({ as: Tag = "h2", text, className, mark, ...rest }) {
  const words = String(text || "").trim().split(/\s+/).filter(Boolean);
  return (
    <Tag className={cx("k-big", className)} aria-label={words.join(" ")} {...rest}>
      {words.map((w, i) => (
        <span key={i} aria-hidden="true">
          <span className="split-line"><span className={cx("split-word", mark && i === words.length - 1 && "k-hl")}>{w}</span></span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}

/* A line of text whose last two words sit on a yellow ink mark. */
export function Lead({ text }) {
  const w = String(text || "").trim().split(/\s+/).filter(Boolean);
  const cut = Math.max(0, w.length - 2);
  return <>{w.slice(0, cut).join(" ")}{cut ? " " : ""}<mark className="k-mark">{w.slice(cut).join(" ")}</mark></>;
}

/* Numbered section tag: a black box with the number, then a mono label. */
export const Tag = ({ n, children, ink }) => (
  <p className="k-tag"><span className={cx("k-tag__n", ink)}>{pad(n)}</span><span className="k-mono">{children}</span></p>
);

/* Section head: tag + big heading, with an optional note on the right. */
export const Head = ({ n, label, title, id, side, ink }) => (
  <div className="k-head">
    <div>
      <Tag n={n} ink={ink}>{label}</Tag>
      <Big id={id} text={title} data-split />
    </div>
    {side ? <div className="k-head__side">{side}</div> : null}
  </div>
);

/* Endless band. The second copy is hidden from screen readers; motion.js moves it. */
export function Band({ items, className, sep, label, track }) {
  const list = (items || []).filter(Boolean);
  if (!list.length) return null;
  const row = (k) => list.map((t, i) => (
    <li key={`${k}${i}`} aria-hidden={k ? "true" : undefined}>{t}<span className="k-band__sep" aria-hidden="true">{sep}</span></li>
  ));
  return (
    <div className={cx("k-band", className)} role={label ? "region" : undefined} aria-label={label}>
      <ul className="k-band__track" data-track={track} role="list">{row("")}{row("b")}</ul>
    </div>
  );
}

export const Crosshair = () => (
  <svg className="k-cross" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <circle cx="12" cy="12" r="7" /><path d="M12 1v22M1 12h22" />
  </svg>
);
