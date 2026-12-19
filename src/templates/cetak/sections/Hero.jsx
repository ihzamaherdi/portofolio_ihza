/* Hero: the name set as a print in three plates, a tilted duotone photo with tape
   and a round stamp, the headline and intro, two buttons. Then a loud ink strip. */
import { S, C, Photo } from "../../../kit";
import { L } from "../labels.js";
import { firstYear, Lead, Band, Crosshair } from "../parts.jsx";

/* The name as a print: two inks a touch off register under the black. */
function Masthead() {
  const first = C.firstName || S.name || "";
  const rest = C.lastName;
  const role = C.roleShort;
  const fit = (t) => ({ "--len": Math.max(4, ...String(t).split(/\s+/).map((w) => w.length)) });
  return (
    <h1 className="k-mast" id="hero-title" aria-label={[S.name, role].filter(Boolean).join(", ")}>
      <span className="k-mast__line k-reg" style={fit(first)} aria-hidden="true">
        <span className="k-reg__plate k-reg__plate--a" data-plate="a">{first}</span>
        <span className="k-reg__plate k-reg__plate--b" data-plate="b">{first}</span>
        <span className="k-reg__key" data-key>{first}</span>
      </span>
      {rest ? <span className="k-mast__line k-mast__ink" style={fit(rest)} aria-hidden="true" data-key>{rest}</span> : null}
      {role ? <span className="k-mast__line k-mast__out" style={fit(role)} aria-hidden="true" data-key>{role}</span> : null}
    </h1>
  );
}

function Print() {
  if (!S.photo) return <p className="k-print k-print--mono" aria-hidden="true">{C.initials}</p>;
  return (
    <figure className="k-print">
      <span className="k-print__tape k-mono">{L.print} 01 / {C.year}</span>
      <span className="k-duo k1 k-print__img"><Photo width={800} height={1000} eager /></span>
      <span className="k-stamp" aria-hidden="true">
        <span className="k-mono">{firstYear ? L.since : L.edition}</span>
        <b>{firstYear || C.year}</b>
        <span className="k-stamp__mark">{C.initials}</span>
      </span>
    </figure>
  );
}

export default function Hero() {
  return (
    <>
      <section className="k-wrap k-hero" id="top" aria-labelledby="hero-title">
        <div className="k-meta k-mono" data-in>
          <span className="k-meta__inks"><span className="k-inks" aria-hidden="true"><i /><i /><i /><i /></span>{L.inks} · {L.edition} {C.year}</span>
          {S.location ? <span className="k-meta__mid">{S.location}</span> : null}
          <Crosshair />
        </div>
        <div className="k-hero__grid">
          <div className="k-hero__title"><Masthead /></div>
          <div className="k-hero__side"><Print /></div>
        </div>
        <div className="k-hero__foot">
          <div className="k-hero__text">
            {S.headline ? <p className="k-lead" data-in><Lead text={S.headline} /></p> : null}
            {S.intro ? <p className="k-intro" data-in>{S.intro}</p> : null}
          </div>
          <div className="k-hero__cta" data-in>
            <a className="k-btn" href="#work">{L.see} <span aria-hidden="true">→</span></a>
            <a className="k-btn k-btn--line" href="#contact">{L.talk} <span aria-hidden="true">↘</span></a>
          </div>
        </div>
      </section>
      <Band items={S.marquee} className="k-strip" sep="✱" label={L.fields} track="back" />
    </>
  );
}
