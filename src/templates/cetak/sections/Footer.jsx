/* Footer: the name large, then the links, copyright and back to top. */
import { S, T, C, NavList } from "../../../kit";
import { L } from "../labels.js";

export default function Footer() {
  return (
    <footer className="k-foot on-color">
      <div className="k-wrap">
        <p className="k-foot__name" aria-hidden="true">{S.name}</p>
        <div className="k-foot__row">
          <nav aria-label={L.index}><NavList className="k-foot__nav" linkClassName="k-foot__a" /></nav>
          <span className="k-mono">{C.footer}</span>
          <a className="k-mono k-foot__a" href="#top">{T.top} ↑</a>
        </div>
      </div>
    </footer>
  );
}
