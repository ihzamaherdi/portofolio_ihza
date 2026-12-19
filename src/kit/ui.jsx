/* Small shared pieces every template uses, so behaviour is the same everywhere
   (Shneiderman's eight rules): the same buttons and wording, the section in view
   marked in the menu, copy buttons that confirm in place, Esc closes the menu,
   a back-to-top button on long pages. */
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { S, T, C } from "./site.js";
import { useScrollLock } from "./motion.jsx";

const cx = (...a) => a.filter(Boolean).join(" ");

/* ---- Skip link ------------------------------------------------------------- */
export const Skip = () => <a className="skip" href="#main">{T.skip}</a>;

/* ---- Wayfinding: which section is in view ---------------------------------- */
const CurrentCtx = createContext("");
export function CurrentProvider({ children }) {
  const [id, setId] = useState("");
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const ids = [...new Set((S.nav || []).map((l) => String(l.href || "")).filter((h) => h.startsWith("#") && h.length > 1).map((h) => h.slice(1)))];
    const targets = ids.map((x) => document.getElementById(x)).filter(Boolean);
    if (!targets.length) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setId(e.target.id); }), { rootMargin: "-40% 0px -55% 0px" });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);
  return <CurrentCtx.Provider value={id}>{children}</CurrentCtx.Provider>;
}
export const useCurrent = () => useContext(CurrentCtx);

/* The menu links. aria-current marks the section in view. */
export function NavList({ className, itemClassName, linkClassName, label }) {
  const cur = useCurrent();
  return (
    <ul className={className} role="list" data-nav aria-label={label}>
      {(S.nav || []).map((l) => (
        <li key={l.href} className={itemClassName}>
          <a className={linkClassName} href={l.href} aria-current={cur && l.href === `#${cur}` ? "location" : undefined}>{l.label}</a>
        </li>
      ))}
    </ul>
  );
}

/* ---- Mobile menu: <MenuToggle/> in the header, <Menu/> right after it ----- */
const MenuCtx = createContext(null);
export function MenuProvider({ children }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const lock = useScrollLock();
  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", open);
    lock(open);
    if (!open) return;
    const key = (e) => { if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); } };
    const resize = () => { if (toggle.current && getComputedStyle(toggle.current).display === "none") setOpen(false); };
    document.addEventListener("keydown", key);
    addEventListener("resize", resize);
    return () => { document.removeEventListener("keydown", key); removeEventListener("resize", resize); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  return <MenuCtx.Provider value={{ open, setOpen, toggle }}>{children}</MenuCtx.Provider>;
}
export function MenuToggle({ className }) {
  const { open, setOpen, toggle } = useContext(MenuCtx);
  return (
    <button ref={toggle} className={cx("menu-toggle", className)} type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
      {open ? T.close : T.menu}
    </button>
  );
}
export function Menu({ className }) {
  const { open, setOpen } = useContext(MenuCtx);
  const cur = useCurrent();
  const ref = useRef(null);
  useEffect(() => { if (open) ref.current?.querySelector("a")?.focus({ preventScroll: true }); }, [open]);
  return (
    <div ref={ref} className={cx("menu", className)} id="menu" hidden={!open} data-nav-menu onClick={(e) => { if (e.target.closest("a")) setOpen(false); }}>
      {(S.nav || []).map((l) => <a key={l.href} href={l.href} aria-current={cur && l.href === `#${cur}` ? "location" : undefined}>{l.label}</a>)}
      {S.cv ? <a href={S.cv} download>{T.cv}</a> : null}
    </div>
  );
}

/* ---- Contact ----------------------------------------------------------------- */
export const Email = ({ className }) => (S.email ? <a className={className} href={`mailto:${S.email}`} data-email>{S.email}</a> : null);

/* <CopyScope> holds one copy button and its note; the note says what happened in words. */
const CopyCtx = createContext(null);
export function CopyScope({ children }) {
  const [state, setState] = useState({ msg: "", done: false });
  return <CopyCtx.Provider value={{ state, setState }}>{children}</CopyCtx.Provider>;
}
export function CopyButton({ className, children = T.copy }) {
  const ctx = useContext(CopyCtx);
  const [own, setOwn] = useState({ msg: "", done: false });
  const { state, setState } = ctx || { state: own, setState: setOwn };
  const t = useRef(0);
  useEffect(() => () => clearTimeout(t.current), []);
  if (!S.email) return null;
  const finish = (msg, ok) => {
    setState({ msg, done: ok });
    clearTimeout(t.current);
    t.current = setTimeout(() => setState({ msg: "", done: false }), 3000);
  };
  const copy = async (e) => {
    try { await navigator.clipboard.writeText(S.email); finish(T.copied, true); }
    catch {
      const mail = e.currentTarget.closest("[data-copy-scope]")?.querySelector("[data-email]") || document.querySelector("[data-email]");
      if (mail) { const r = document.createRange(); r.selectNodeContents(mail); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); }
      finish(T.selected, false);
    }
  };
  return (
    <button className={cx(className, state.done && "is-done")} type="button" data-copy onClick={copy}>
      {state.done ? `${T.copiedShort} ✓` : children}
    </button>
  );
}
export function CopyNote({ className }) {
  const ctx = useContext(CopyCtx);
  return <p className={cx("copy-note", className)} role="status" aria-live="polite" data-copy-note>{ctx?.state.msg || ""}</p>;
}

/* Links to the person's profiles. Renders nothing when there are none. */
export function Socials({ className, itemClassName, linkClassName = "btn", arrow = true }) {
  const list = S.socials || [];
  if (!list.length) return null;
  return (
    <ul className={className} role="list" data-socials>
      {list.map((s) => (
        <li key={s.url + s.label} className={itemClassName}>
          <a className={linkClassName} href={s.url} target="_blank" rel="noopener">
            {s.label}{arrow ? <> <span className="btn__arrow" aria-hidden="true">↗</span></> : null}
          </a>
        </li>
      ))}
    </ul>
  );
}

export const CvLink = ({ className, children = T.cv }) => (S.cv ? <a className={className} href={S.cv} download data-cv>{children}</a> : null);

/* ---- Photo: fills its frame; the frame sets the shape ---------------------------- */
export function Photo({ className, eager = false, width = 600, height = 720 }) {
  if (!S.photo) return null;
  return <img className={className} src={S.photo} alt={`${T.photo} ${S.name || ""}`.trim()} width={width} height={height} data-photo loading={eager ? undefined : "lazy"} decoding="async" />;
}

/* ---- A heading split into masked words for splitIn() --------------------------- */
export function Split({ as: Tag = "h1", text = "", className, ...rest }) {
  const words = String(text).trim().split(/\s+/).filter(Boolean);
  return (
    <Tag className={className} aria-label={text} {...rest}>
      {words.map((w, i) => (
        <span key={i}><span className="split-line" aria-hidden="true"><span className="split-word">{w}</span></span>{i < words.length - 1 ? " " : ""}</span>
      ))}
    </Tag>
  );
}

/* ---- Back to top: appears after two screens, hides while the menu is open -------- */
export function ToTop() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    let tick = false;
    const check = () => { tick = false; setOn(scrollY > innerHeight * 2); };
    const onScroll = () => { if (!tick) { tick = true; requestAnimationFrame(check); } };
    addEventListener("scroll", onScroll, { passive: true });
    check();
    return () => removeEventListener("scroll", onScroll);
  }, []);
  return <a className={cx("to-top", on && "is-on")} href="#top" aria-label={T.top}><span aria-hidden="true">↑</span></a>;
}

/* True once the page has scrolled past `px` (for headers that change when stuck). */
export function useScrolled(px = 8) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const f = () => setOn(scrollY > px);
    f();
    addEventListener("scroll", f, { passive: true });
    return () => removeEventListener("scroll", f);
  }, [px]);
  return on;
}

export { cx, C };
