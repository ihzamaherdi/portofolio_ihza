/* Everything a template needs, from one place: import { S, T, C, P, … } from "../../kit";

   site.js      content (S), UI words (T), derived values (C), projects (P), small helpers
   motion.jsx   GSAP + Lenis set-up, useMotion() for a template's animation, splitIn()
   ui.jsx       shared pieces: skip link, nav list, mobile menu, email + copy, socials, photo
   dialog.jsx   the project dialog every template opens from its project cards
   MailForm.jsx a contact form that opens the visitor's mail app
   Site.jsx     the wrapper every template renders inside */
export { S, T, C, P, ID, pad, initials, fillRows } from "./site.js";
export { MotionProvider, useMotion, useMotionState, useAnchors, useReveal, useScrollLock, useScrollTo, splitIn } from "./motion.jsx";
export { Skip, NavList, MenuProvider, MenuToggle, Menu, Email, CopyScope, CopyButton, CopyNote, Socials, CvLink, Photo, Split, ToTop, useScrolled, useCurrent, cx } from "./ui.jsx";
export { ProjectsProvider, useOpenProject, projectButton } from "./dialog.jsx";
export { default as MailForm } from "./MailForm.jsx";
export { default as Site } from "./Site.jsx";
