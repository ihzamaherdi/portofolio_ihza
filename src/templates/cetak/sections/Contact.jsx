/* Contact: the title, email, copy and CV buttons, and a receipt-style calling card
   with name, role, location, status and links. */
import { S, C, Email, CopyScope, CopyButton, CopyNote, Socials, CvLink } from "../../../kit";
import { L } from "../labels.js";
import { NUM, Big, Tag } from "../parts.jsx";

export default function Contact() {
  const receipt = [[L.name, S.name], [L.role, S.role || C.roleShort], [L.place, S.location], [L.status, S.status]].filter(([, v]) => v);
  return (
    <section className="k-wrap k-sec k-contact" id="contact" aria-labelledby="contact-title">
      <div className="k-contact__main" data-copy-scope>
        <CopyScope>
          <Tag n={NUM.contact} ink="k1">{L.contact}</Tag>
          <Big id="contact-title" text={S.contactTitle} data-split />
          <p className="k-contact__mail"><Email /></p>
          <div className="k-contact__row">
            <CopyButton className="k-btn" />
            <CvLink className="k-btn k-btn--line" />
          </div>
          <CopyNote />
        </CopyScope>
      </div>
      <aside className="k-receipt" aria-label={L.receipt} data-rise>
        <p className="k-receipt__h k-mono">{L.receipt}</p>
        <dl>
          {receipt.map(([k, v]) => <div key={k}><dt className="k-mono">{k}</dt><dd>{v}</dd></div>)}
        </dl>
        {(S.socials || []).length ? (
          <div className="k-receipt__links">
            <p className="k-mono">{L.links}</p>
            <Socials className="k-socials" linkClassName="k-socials__a" />
          </div>
        ) : null}
        <span className="k-receipt__sticker k-mono" aria-hidden="true">{C.initials} · {C.year}</span>
      </aside>
    </section>
  );
}
