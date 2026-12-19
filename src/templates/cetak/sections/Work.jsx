/* Work: a contact sheet of projects, screenshots shown in full colour, closed by
   a cell that asks for the next project. */
import { S, C, P, pad, useOpenProject, projectButton } from "../../../kit";
import { L } from "../labels.js";
import { NUM, Head } from "../parts.jsx";

/* The closing cell fills the last row (desktop 3 columns, tablet 2). */
const closer = (n) => ({ "--sl": 3 - (n % 3) || 3, "--sm": n % 2 ? 1 : 2 });

export default function Work() {
  const open = useOpenProject();
  return (
    <section className="k-wrap k-sec" id="work" aria-labelledby="work-title">
      <Head n={NUM.work} label={L.work.join(" ")} title={L.workH} id="work-title" side={S.workMeta ? <p>{S.workMeta}</p> : null} />
      <ul className="k-sheet" role="list">
        {P.map((p, i) => (
          <li key={p.id || i} className="k-frame" data-rise>
            <button type="button" className="k-frame__btn" {...projectButton(open, i)}>
              <span className="k-frame__top">
                <span className="k-chip k-mono">{pad(i + 1)} · {p.tags?.[0] || p.year}</span>
                <span className="k-frame__arrow" aria-hidden="true">↗</span>
              </span>
              <span className="k-frame__img">
                <img src={p.cover} alt="" width="1366" height="768" loading={i < 3 ? "eager" : "lazy"} decoding="async" />
              </span>
              <span className="k-frame__cap">
                <span className="k-frame__title">{p.title}</span>
                <span className="k-mono k-dim">{p.year}</span>
              </span>
              {p.tech?.length ? <span className="k-frame__tech k-mono k-dim">{p.tech.join(" · ")}</span> : null}
            </button>
          </li>
        ))}
        <li className="k-frame k-frame--end" style={closer(P.length)} data-rise>
          <span className="k-frame__count tabular-nums" aria-hidden="true">{C.projectCount}</span>
          <p className="k-frame__ask">{L.ask}</p>
          <a className="k-btn k-btn--line" href="#contact">{L.write} <span aria-hidden="true">→</span></a>
        </li>
      </ul>
    </section>
  );
}
