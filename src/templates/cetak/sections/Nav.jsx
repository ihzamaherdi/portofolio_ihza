/* A running ticker over the sticky header: brand with two ink dots, numbered links,
   a contact button, and the menu button on small screens. */
import { S, T, C, NavList, MenuToggle, Menu } from "../../../kit";
import { L } from "../labels.js";
import { Band } from "../parts.jsx";

export default function Nav() {
  const ticker = [S.name, C.roleShort, S.location, S.status, `${L.edition} ${C.year}`];
  return (
    <>
      <Band items={ticker} className="k-ticker k-mono" sep="◆" track="fwd" />
      <header className="k-nav" id="nav">
        <a className="k-brand" href="#top">
          <span className="k-brand__dots" aria-hidden="true"><i /><i /></span>
          <span className="k-brand__name">{S.name}</span>
        </a>
        <nav className="k-nav__links" aria-label={T.mainNav}>
          <NavList className="k-nav__list" linkClassName="k-nav__a" />
        </nav>
        <a className="k-btn k-nav__cta" href="#contact">{L.talk} <span aria-hidden="true">↘</span></a>
        <MenuToggle className="k-toggle" />
      </header>
      <Menu />
    </>
  );
}
