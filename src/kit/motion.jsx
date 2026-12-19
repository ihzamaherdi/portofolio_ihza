/* Motion: Lenis smooth scrolling + GSAP ScrollTrigger. Everything stays visible without it. */
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

const reduceQuery = () => typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
const intensity = () => {
  const v = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--motion-intensity"));
  return Math.max(0, Math.min(1, Number.isNaN(v) ? 1 : v));
};

const Ctx = createContext({ m: null, lenis: { current: null } });

/* Decides once whether motion may run: not with reduced motion, not at --motion-intensity: 0. */
const decide = () => {
  const k = intensity();
  if (reduceQuery() || k === 0) { document.documentElement.classList.remove("js-motion"); return null; }
  gsap.registerPlugin(ScrollTrigger);
  window.__motionReady = true;
  return { gsap, ScrollTrigger, k };
};

export function MotionProvider({ smooth = true, children }) {
  const [m] = useState(decide);
  const lenis = useRef(null);
  useEffect(() => {
    if (!m || !smooth) return;
    const l = new Lenis({ lerp: 0.1, smoothWheel: true });
    lenis.current = l;
    l.on("scroll", ScrollTrigger.update);
    const tick = (t) => l.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); l.destroy(); lenis.current = null; };
  }, [m, smooth]);
  return <Ctx.Provider value={{ m, lenis }}>{children}</Ctx.Provider>;
}

/* { gsap, ScrollTrigger, k } when motion runs, otherwise null. k = --motion-intensity (0..1). */
export const useMotionState = () => useContext(Ctx).m;
const useLenis = () => useContext(Ctx).lenis;

/* Run GSAP code once the template is on the page. Selectors are scoped to the returned ref
   when it is attached, else to the whole document. Everything is reverted on unmount. */
export function useMotion(fn, deps = []) {
  const m = useMotionState();
  const scope = useRef(null);
  useLayoutEffect(() => {
    if (!m) return;
    const ctx = m.gsap.context(() => fn(m), scope.current || undefined);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [m, ...deps]);
  return scope;
}

/* Pause smooth scrolling while a dialog or the menu is open. */
export function useScrollLock() {
  const lenis = useLenis();
  return (on) => { const l = lenis.current; if (l) on ? l.stop() : l.start(); };
}

export function useScrollTo() {
  const lenis = useLenis();
  return (hash, offset = 0) => {
    const el = hash === "#top" ? document.body : document.querySelector(hash);
    if (!el) return;
    const l = lenis.current;
    if (l) l.scrollTo(hash === "#top" ? 0 : el, { offset: -offset, duration: 1.1 });
    else window.scrollTo({ top: hash === "#top" ? 0 : el.getBoundingClientRect().top + scrollY - offset, behavior: reduceQuery() ? "auto" : "smooth" });
    if (el.id) { el.setAttribute("tabindex", "-1"); el.focus({ preventScroll: true }); }
  };
}

/* In-page links (#work, #top) scroll smoothly and move focus to the section. */
export function useAnchors(offset = () => 0) {
  const scrollTo = useScrollTo();
  useEffect(() => {
    const on = (e) => {
      const a = e.target.closest?.('a[href^="#"]');
      if (!a || a.getAttribute("href").length < 2 || e.defaultPrevented || a.closest("dialog")) return;
      if (!document.querySelector(a.getAttribute("href") === "#top" ? "body" : a.getAttribute("href"))) return;
      e.preventDefault();
      scrollTo(a.getAttribute("href"), offset());
    };
    document.addEventListener("click", on);
    return () => document.removeEventListener("click", on);
  });
}

/* Fade-up for every [data-reveal] as it enters the viewport. Call once, after the page renders. */
export function useReveal() {
  const m = useMotionState();
  useLayoutEffect(() => {
    if (!m) return;
    const ctx = m.gsap.context(() => {
      m.ScrollTrigger.batch("[data-reveal]", {
        start: "top 90%", once: true,
        onEnter: (els) => m.gsap.to(els, { opacity: 1, y: 0, duration: 0.9 * (0.6 + 0.4 * m.k), ease: "power3.out", stagger: 0.08 }),
      });
    });
    return () => ctx.revert();
  }, [m]);
}

/* Masked word-by-word entrance for a heading rendered with <Split>. */
export const splitIn = (m, el, opts = {}) => {
  const words = el ? el.querySelectorAll(".split-word") : [];
  if (!m || !words.length) return;
  m.gsap.from(words, { yPercent: 110, duration: 1 * (0.6 + 0.4 * m.k), ease: "power4.out", stagger: 0.06, ...opts });
};
