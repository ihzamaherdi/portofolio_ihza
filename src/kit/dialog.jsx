/* Project dialog. Any button made with projectButton(i) opens project i.
   It says "Project 2 of 4", steps to the previous or next project, swipes through
   the project's images, closes with Esc, ✕ or the backdrop, and gives focus back. */
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { P, T } from "./site.js";
import { useScrollLock } from "./motion.jsx";

const Ctx = createContext(() => {});
const reduce = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;

export function ProjectsProvider({ children }) {
  const [at, setAt] = useState(-1);
  const trigger = useRef(null);
  const open = useCallback((i, el) => {
    if (!P[i]) return;
    if (el) trigger.current = el;
    setAt(i);
  }, []);
  return (
    <Ctx.Provider value={open}>
      {children}
      <ProjectDialog at={at} setAt={setAt} trigger={trigger} />
    </Ctx.Provider>
  );
}

/* Props for any element that opens project i: <button {...projectButton(i)}>. */
export function useOpenProject() { return useContext(Ctx); }
export function projectButton(open, i) {
  return { "data-project": i, "aria-haspopup": "dialog", onClick: (e) => { e.preventDefault(); open(i, e.currentTarget); } };
}

function ProjectDialog({ at, setAt, trigger }) {
  const ref = useRef(null);
  const scroll = useRef(null);
  const gal = useRef(null);
  const [slide, setSlide] = useState(0);
  const lock = useScrollLock();
  const p = P[at];

  useLayoutEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (p && !d.open) { d.showModal(); lock(true); }
    if (scroll.current) scroll.current.scrollTop = 0;
    if (gal.current) gal.current.scrollLeft = 0;
    setSlide(0);
    /* A step button that just became disabled loses focus: hand it to the other one. */
    const a = document.activeElement;
    if (p && (a?.disabled || a === document.body)) d.querySelector(`[data-step="${at <= 0 ? 1 : -1}"]`)?.focus({ preventScroll: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [at]);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    const onClose = () => { lock(false); setAt(-1); trigger.current?.focus({ preventScroll: true }); };
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const imgs = p ? (p.images?.length ? p.images : [p.cover]) : [];
  const go = (dir) => { const g = gal.current; if (g) g.scrollBy({ left: dir * g.clientWidth, behavior: reduce() ? "auto" : "smooth" }); };
  const step = (dir) => {
    const to = at + dir;
    if (!P[to]) return;
    trigger.current = document.querySelector(`[data-project="${to}"]`) || trigger.current;
    setAt(to);
  };

  return (
    <dialog ref={ref} className="dlg" aria-labelledby="dlg-title" onClick={(e) => { if (e.target === ref.current) ref.current.close(); }}>
      {p ? (
        <div className="dlg__scroll" data-lenis-prevent ref={scroll}>
          <div className="dlg__head">
            <div className="dlg__title"><p className="dlg__pos" data-pos>{`${T.project} ${at + 1} ${T.of} ${P.length}`}</p><h2 id="dlg-title">{p.title}</h2></div>
            <button className="btn btn--icon dlg__close" type="button" aria-label={T.close} onClick={() => ref.current.close()}><span aria-hidden="true">✕</span></button>
          </div>
          <div className="dlg__body">
            <div className="dlg__media">
              <div className="dlg__gallery" tabIndex={0} ref={gal} aria-label={`${T.gallery} ${p.title}`}
                onScroll={(e) => { const g = e.currentTarget; if (g.clientWidth) setSlide(Math.min(imgs.length - 1, Math.round(g.scrollLeft / g.clientWidth))); }}
                onKeyDown={(e) => { if (/Arrow(Left|Right)/.test(e.key)) { e.preventDefault(); go(e.key === "ArrowRight" ? 1 : -1); } }}>
                {imgs.map((src, k) => (
                  <figure key={src + k}><img src={src} alt={`${p.title}, ${T.image} ${k + 1} ${T.of} ${imgs.length}`} loading="lazy" decoding="async" /></figure>
                ))}
              </div>
              {imgs.length > 1 ? (
                <div className="dlg__nav">
                  <span className="dlg__count" data-gcount aria-live="polite">{`${slide + 1} / ${imgs.length}`}</span>
                  <button className="btn btn--icon btn--sm" type="button" aria-label={T.prev} disabled={slide <= 0} onClick={() => go(-1)}>←</button>
                  <button className="btn btn--icon btn--sm" type="button" aria-label={T.next} disabled={slide >= imgs.length - 1} onClick={() => go(1)}>→</button>
                </div>
              ) : null}
            </div>
            <div className="dlg__intro">
              <p className="dlg__lead">{p.summary}</p>
              {p.tech?.length ? (
                <ul className="dlg__tech" role="list" aria-label={T.tech}>
                  {p.tech.map((t) => <li key={t} className="chip chip--soft">{t}</li>)}
                </ul>
              ) : null}
            </div>
            <dl className="dlg__facts">
              <div><dt>{T.year}</dt><dd>{p.year}</dd></div>
              <div><dt>{T.role}</dt><dd>{p.role}</dd></div>
              <div><dt>{T.client}</dt><dd>{p.client || "–"}</dd></div>
            </dl>
            {p.problem || p.did?.length ? (
              <div className="dlg__cols">
                {p.problem ? <div><h3>{T.problem}</h3><p>{p.problem}</p></div> : null}
                {p.did?.length ? <div><h3>{T.did}</h3><ul>{p.did.map((d, k) => <li key={k}>{d}</li>)}</ul></div> : null}
              </div>
            ) : null}
          </div>
          <div className="dlg__foot">
            <div className="dlg__links">
              {(p.demo || p.link) ? <a className="btn btn--primary btn--sm" href={p.demo || p.link} target="_blank" rel="noopener">{T.demo} <span className="btn__arrow" aria-hidden="true">↗</span></a> : null}
              {p.repo ? <a className="btn btn--sm" href={p.repo} target="_blank" rel="noopener">{T.repo} <span className="btn__arrow" aria-hidden="true">↗</span></a> : null}
            </div>
            <div className="dlg__step" hidden={P.length < 2}>
              <button className="btn btn--sm" type="button" data-step="-1" aria-label={T.prevProject} disabled={at <= 0} onClick={() => step(-1)}><span aria-hidden="true">←</span> {T.prevShort}</button>
              <button className="btn btn--sm" type="button" data-step="1" aria-label={T.nextProject} disabled={at >= P.length - 1} onClick={() => step(1)}>{T.nextShort} <span aria-hidden="true">→</span></button>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}
