/* All of this template's animation, in one place. Runs only when motion is allowed;
   with reduced motion the page shows still and complete. k scales distances. */
import { useMotion, splitIn } from "../../kit";

export default function useCetakMotion() {
  useMotion((m) => {
    const { gsap, ScrollTrigger, k } = m;
    /* Plates slide into (near) register, then the black lands. */
    const tl = gsap.timeline({ delay: 0.1 });
    tl.from("[data-plate=a]", { x: -40 * k, y: -18 * k, opacity: 0, duration: 0.9, ease: "power3.out" }, 0)
      .from("[data-plate=b]", { x: 40 * k, y: 18 * k, opacity: 0, duration: 0.9, ease: "power3.out" }, 0.05)
      .from(".k-mast [data-key]", { yPercent: 60, opacity: 0, duration: 0.9, ease: "power4.out", stagger: 0.1 }, 0.2)
      .from(".k-hero [data-in]", { opacity: 0, y: 16, duration: 0.7, ease: "power3.out", stagger: 0.07 }, 0.45)
      .from(".k-print", { y: 60 * k, rotate: 6, opacity: 0, duration: 1.2, ease: "power3.out" }, 0.15)
      .from(".k-print__tape", { scaleX: 0, transformOrigin: "left center", duration: 0.5, ease: "power2.out" }, 0.9);
    const stamp = document.querySelector(".k-stamp");
    if (stamp) gsap.to(stamp, { rotate: 200 * k, ease: "none", scrollTrigger: { trigger: ".k-hero", start: "top top", end: "bottom top", scrub: true } });
    for (const h of gsap.utils.toArray("[data-split]")) {
      ScrollTrigger.create({ trigger: h, start: "top 88%", once: true, onEnter: () => splitIn(m, h) });
    }
    const rise = gsap.utils.toArray("[data-rise]");
    gsap.set(rise, { opacity: 0, y: 28 });
    ScrollTrigger.batch(rise, {
      start: "top 90%", once: true,
      onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.07, clearProps: "transform,opacity" }),
    });
    /* The flat ink circles behind the about photo drift at their own pace. */
    for (const [sel, d] of [[".k-dot--a", -40], [".k-dot--b", 60]]) {
      const el = document.querySelector(sel);
      if (el) gsap.fromTo(el, { y: -d * k }, { y: d * k, ease: "none", scrollTrigger: { trigger: el.parentElement, scrub: true } });
    }
    /* Two bands, running in opposite directions; each slows under the pointer. */
    const offs = [];
    for (const track of gsap.utils.toArray("[data-track]")) {
      const back = track.dataset.track === "back";
      track.classList.add("is-moving");
      const dur = Math.max(20, track.scrollWidth / 80);
      const loop = back
        ? gsap.fromTo(track, { xPercent: -50 }, { xPercent: 0, duration: dur, ease: "none", repeat: -1 })
        : gsap.to(track, { xPercent: -50, duration: dur, ease: "none", repeat: -1 });
      const view = track.parentElement;
      const slow = () => gsap.to(loop, { timeScale: 0.25, duration: 0.5 });
      const fast = () => gsap.to(loop, { timeScale: 1, duration: 0.5 });
      view.addEventListener("pointerenter", slow);
      view.addEventListener("pointerleave", fast);
      offs.push(() => { view.removeEventListener("pointerenter", slow); view.removeEventListener("pointerleave", fast); track.classList.remove("is-moving"); });
    }
    return () => offs.forEach((f) => f());
  });
}
