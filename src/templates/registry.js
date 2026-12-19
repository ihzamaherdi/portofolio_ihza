/* Finds the templates, palettes and the picker that this site still holds.
   The skill's finalize script deletes the ones you did not choose; nothing here
   has to change when it does. */
const metas = import.meta.glob("./*/meta.js", { eager: true, import: "default" });
const views = import.meta.glob("./*/Template.jsx");
const paletteCss = import.meta.glob("../palettes/*.css");
const paletteInfo = import.meta.glob("../palettes/index.js", { eager: true, import: "default" });
const pickers = import.meta.glob("../picker/Picker.jsx");

const ORDER = ["lensa", "majalah", "galeri", "panggung", "bento", "catatan", "cetak", "ceria", "dasbor", "papan"];
const rank = (id) => (ORDER.indexOf(id) + 1 || 99);

export const templates = Object.entries(metas)
  .map(([path, meta]) => ({ ...meta, id: path.split("/")[1] }))
  .filter((t) => views[`./${t.id}/Template.jsx`])
  .sort((a, b) => rank(a.id) - rank(b.id) || a.id.localeCompare(b.id));

export const palettes = Object.values(paletteInfo)[0] || [];
export const hasPalette = (id) => Boolean(id && paletteCss[`../palettes/${id}.css`]);
export const loadPalette = (id) => (hasPalette(id) ? paletteCss[`../palettes/${id}.css`]() : Promise.resolve());
export const findTemplate = (id) => templates.find((t) => t.id === id);
export const loadTemplate = (id) => views[`./${id}/Template.jsx`]().then((m) => m.default);
export const loadPicker = () => (pickers["../picker/Picker.jsx"] ? pickers["../picker/Picker.jsx"]().then((m) => m.default) : Promise.resolve(null));
