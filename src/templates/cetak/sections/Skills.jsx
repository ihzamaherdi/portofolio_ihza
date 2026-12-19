/* Skills: a dark band with one numbered step per skill group. */
import { S, pad, fillRows } from "../../../kit";
import { L } from "../labels.js";
import { NUM, Head } from "../parts.jsx";

export default function Skills() {
  const skills = S.skills || [];
  if (!skills.length) return null;
  const rows = fillRows(skills.length, 4);
  return (
    <section className="k-sec k-dark on-color" id="skills" aria-labelledby="skills-title">
      <div className="k-wrap">
        <Head n={NUM.skills} label={L.skills} title={L.skillsH} id="skills-title" ink="k3" />
        <ol className="k-steps fill-rows" role="list">
          {skills.map((g, i) => (
            <li key={g.group} className="k-step" style={rows[i]} data-rise>
              <span className="k-step__n k-mono">{pad(i + 1)}</span>
              <h3 className="k-step__h">{g.group}</h3>
              <ul className="k-step__list" role="list">{(g.items || []).map((s) => <li key={s}>{s}</li>)}</ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
