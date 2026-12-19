/* About: a duotone photo with a quoted lead, the about text, and a row of figures,
   with two flat ink circles drifting behind. */
import { S, C, Photo } from "../../../kit";
import { L } from "../labels.js";
import { NUM, Big, Tag } from "../parts.jsx";

export default function About() {
  const stats = [[C.projectCount, L.projects], [C.years, L.years], [C.skillCount, L.skillsN], [S.location, L.base]]
    .filter(([v]) => v && v !== "00");
  return (
    <section className="k-sec k-about" id="about" aria-labelledby="about-title">
      <div className="k-wrap k-about__grid">
        <div className="k-about__media">
          <i className="k-dot k-dot--a" aria-hidden="true" />
          {S.photo ? <figure className="k-duo k2 k-about__photo"><Photo width={800} height={1000} /></figure> : null}
          {S.aboutLead ? <p className="k-note k-mono" data-rise>“{S.aboutLead}”</p> : null}
        </div>
        <div className="k-about__text">
          <i className="k-dot k-dot--b" aria-hidden="true" />
          <Tag n={NUM.about}>{L.about}</Tag>
          <Big id="about-title" text={`${L.hello} ${C.firstName || S.name}.`} mark data-split />
          <div className="k-about__body">{(S.about || []).map((t, i) => <p key={i}>{t}</p>)}</div>
          {stats.length ? (
            <dl className="k-stats">
              {stats.map(([v, l]) => (
                <div key={l} className="k-stat"><dt className="k-mono">{l}</dt><dd className="tabular-nums">{v}</dd></div>
              ))}
            </dl>
          ) : null}
        </div>
      </div>
    </section>
  );
}
