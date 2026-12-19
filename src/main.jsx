/* Start-up. Until src/site.config.js names a template, the site opens on the
   template picker; nothing else is shown. ?preview=<id> renders one template for
   the picker's previews (&palette=<id> and &theme=light|dark are optional).
   ?pick shows the picker again after a template was chosen. */
import "./styles/index.css";
import { createRoot } from "react-dom/client";
import config from "./site.config.js";
import { templates, findTemplate, hasPalette, loadPalette, loadTemplate, loadPicker } from "./templates/registry.js";
import { S } from "./kit/site.js";

const q = new URLSearchParams(location.search);
const html = document.documentElement;
const theme = q.get("theme");
if (theme === "light" || theme === "dark") html.dataset.theme = theme;
if (S.lang) html.lang = S.lang;

const root = createRoot(document.getElementById("root"));
const preview = q.get("preview");
const chosen = findTemplate(preview) || (!preview && !q.has("pick") && findTemplate(config.template));

const title = (t) => {
  const role = S.role || S.roleShort || "";
  document.title = role ? `${S.name} · ${role}` : S.name || "Portfolio";
  if (preview) document.title += ` · ${t.name}`;
};

async function start() {
  if (chosen) {
    const palette = [q.get("palette"), preview ? null : config.palette, chosen.palette, "clean-grid"].find(hasPalette);
    const [Template] = await Promise.all([loadTemplate(chosen.id), loadPalette(palette)]);
    html.dataset.template = chosen.id;
    html.dataset.palette = palette || "";
    title(chosen);
    root.render(<Template />);
    return;
  }
  const Picker = await loadPicker();
  html.classList.remove("js-motion");
  window.__motionReady = true;
  if (Picker) return root.render(<Picker templates={templates} />);
  /* No picker left and no template chosen: show the first template rather than a blank page. */
  const first = templates[0];
  if (!first) return;
  const [Template] = await Promise.all([loadTemplate(first.id), loadPalette(first.palette)]);
  title(first);
  root.render(<Template />);
}
start();
