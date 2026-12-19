/* A contact form that sends nothing itself. It checks the two fields, says what is
   missing next to the field, then opens the visitor's mail app with a new email to
   S.email, the name in the subject and the message in the body, and says so.
   Without an email in src/content.js it renders nothing.

   Class names come from `prefix`, so each template styles it its own way:
   <MailForm prefix="ce-form" buttonClass="ce-btn" /> gives .ce-form, .ce-form__field,
   .ce-form__label, .ce-form__input, .ce-form__error and .ce-form__foot. */
import { useState } from "react";
import { S, ID } from "./site.js";

const SAY = ID
  ? { name: "Tulis nama kamu dulu.", message: "Tulis pesannya dulu.", open: "Aplikasi email kamu terbuka dengan pesan ini. Pesan terkirim setelah kamu menekan Kirim di sana.", hi: "Halo dari", nameL: "Nama", msgL: "Pesan", send: "Kirim lewat email" }
  : { name: "Please write your name.", message: "Please write a message.", open: "Your mail app is open with this message. It is sent once you press Send there.", hi: "Hello from", nameL: "Name", msgL: "Message", send: "Send by email" };

export default function MailForm({ prefix = "mail-form", buttonClass = "btn btn--primary", label = SAY.send, renderLabel = (t) => t, ...rest }) {
  const [val, setVal] = useState({ name: "", message: "" });
  const [err, setErr] = useState({});
  const [note, setNote] = useState("");
  if (!S.email) return null;
  const empty = (k, v = val[k]) => !String(v).trim();
  const change = (k) => (e) => {
    const v = e.target.value;
    setVal((s) => ({ ...s, [k]: v }));
    if (err[k]) setErr((s) => ({ ...s, [k]: empty(k, v) }));
  };
  const submit = (e) => {
    e.preventDefault();
    const bad = { name: empty("name"), message: empty("message") };
    setErr(bad);
    const first = ["name", "message"].find((k) => bad[k]);
    if (first) { setNote(""); e.currentTarget.elements[first].focus(); return; }
    location.href = `mailto:${S.email}?subject=${encodeURIComponent(`${SAY.hi} ${val.name}`)}&body=${encodeURIComponent(val.message)}`;
    setNote(SAY.open);
  };
  const field = (k, text, Tag, extra) => (
    <div className={`${prefix}__field`}>
      <label className={`${prefix}__label`} htmlFor={`f-${k}`}>{text}</label>
      <Tag className={`${prefix}__input`} id={`f-${k}`} name={k} value={val[k]} onChange={change(k)} required
        aria-invalid={String(!!err[k])} aria-describedby={err[k] ? `f-${k}-err` : undefined} {...extra} />
      {err[k] ? <p className={`${prefix}__error`} id={`f-${k}-err`}>{SAY[k]}</p> : null}
    </div>
  );
  return (
    <form className={prefix} noValidate onSubmit={submit} {...rest}>
      {field("name", SAY.nameL, "input", { type: "text", autoComplete: "name" })}
      {field("message", SAY.msgL, "textarea", { rows: 4 })}
      <div className={`${prefix}__foot`}>
        <p className="copy-note" role="status" aria-live="polite">{note}</p>
        <button className={buttonClass} type="submit">{renderLabel(label)}</button>
      </div>
    </form>
  );
}
