/* Experience: tear-off tickets, the top of each in one of the four inks. */
import { S, fillRows, cx } from "../../../kit";
import { L } from "../labels.js";
import { INKS, NUM, Head } from "../parts.jsx";

export default function Experience() {
  const xp = S.experience || [];
  if (!xp.length) return null;
  const rows = fillRows(xp.length, 3);
  return (
    <section className="k-wrap k-sec" id="experience" aria-labelledby="xp-title">
      <Head n={NUM.xp} label={L.xp} title={L.xpH} id="xp-title" side={S.xpMeta ? <p>{S.xpMeta}</p> : null} />
      <ol className="k-tickets fill-rows" role="list">
        {xp.map((x, i) => (
          <li key={i} className="k-ticket" style={rows[i]} data-rise>
            <div className={cx("k-ticket__top", INKS[i % 4])}>
              <span className="k-ticket__yr tabular-nums">{x.start}</span>
              <span className="k-mono">{x.end ? `→ ${x.end}` : ""}</span>
            </div>
            <div className="k-ticket__body">
              <h3 className="k-ticket__role">{x.role}</h3>
              <p className="k-mono k-dim">{x.org}</p>
              {x.note ? <p className="k-ticket__note">{x.note}</p> : null}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
