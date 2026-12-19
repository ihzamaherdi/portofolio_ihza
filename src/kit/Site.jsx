/* Wraps every template: motion, wayfinding, menu, project dialog, back-to-top.
   A template renders inside <Site> and only describes its own page. */
import { useEffect, useLayoutEffect } from "react";
import { S } from "./site.js";
import { MotionProvider, useAnchors, useReveal } from "./motion.jsx";
import { CurrentProvider, MenuProvider, ToTop } from "./ui.jsx";
import { ProjectsProvider } from "./dialog.jsx";

function After({ anchorOffset, toTop }) {
  useAnchors(anchorOffset);
  useReveal();
  useLayoutEffect(() => { document.documentElement.classList.add("is-rendered"); }, []);
  return toTop ? <ToTop /> : null;
}

export default function Site({ children, smooth = true, anchorOffset, toTop = true }) {
  useEffect(() => {
    if (S.lang) document.documentElement.lang = S.lang;
    if (S.photoFocus) document.documentElement.style.setProperty("--photo-focus", String(S.photoFocus));
  }, []);
  return (
    <MotionProvider smooth={smooth}>
      <CurrentProvider>
        <MenuProvider>
          <ProjectsProvider>
            {children}
            <After anchorOffset={anchorOffset} toTop={toTop} />
          </ProjectsProvider>
        </MenuProvider>
      </CurrentProvider>
    </MotionProvider>
  );
}
