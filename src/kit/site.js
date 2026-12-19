/* Content and UI words every template reads. Content lives in src/content.js. */
import SITE from "../content.js";

export const S = SITE || {};
export const ID = String(S.lang || "id").startsWith("id");
export const pad = (n) => String(n).padStart(2, "0");
export const initials = (n) => String(n || "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("");

/* UI words. Content words live in src/content.js. */
export const T = ID
  ? { menu: "Menu", close: "Tutup", year: "Tahun", role: "Peran", client: "Untuk", problem: "Masalahnya", did: "Yang saya kerjakan",
      tech: "Teknologi", demo: "Live Demo", repo: "Source Code",
      copied: "Email tersalin.", copiedShort: "Tersalin", selected: "Email sudah ditandai, tekan Ctrl/Cmd + C untuk menyalin.",
      cv: "Unduh CV", image: "gambar", of: "dari", prev: "Gambar sebelumnya", next: "Gambar berikutnya", gallery: "Galeri", photo: "Foto", now: "Sekarang",
      project: "Proyek", prevProject: "Proyek sebelumnya", nextProject: "Proyek berikutnya", prevShort: "Sebelumnya", nextShort: "Berikutnya", top: "Kembali ke atas",
      skip: "Lewati ke konten", mainNav: "Navigasi utama", copy: "Salin email" }
  : { menu: "Menu", close: "Close", year: "Year", role: "Role", client: "For", problem: "The problem", did: "What I did",
      tech: "Tech", demo: "Live Demo", repo: "Source Code",
      copied: "Email copied.", copiedShort: "Copied", selected: "Email selected, press Ctrl/Cmd + C to copy.",
      cv: "Download CV", image: "image", of: "of", prev: "Previous image", next: "Next image", gallery: "Gallery", photo: "Photo", now: "Now",
      project: "Project", prevProject: "Previous project", nextProject: "Next project", prevShort: "Previous", nextShort: "Next", top: "Back to top",
      skip: "Skip to content", mainNav: "Main navigation", copy: "Copy email" };

const years = () => {
  const y = (S.experience || []).map((x) => parseInt(x.start, 10)).filter((n) => n > 1900);
  return y.length ? String(Math.max(1, new Date().getFullYear() - Math.min(...y))) : "";
};

/* Derived values, so templates never repeat the same small calculations. */
export const C = {
  initials: initials(S.name),
  roleShort: S.roleShort || S.role || "",
  footer: `© ${new Date().getFullYear()} ${S.name || ""}`,
  year: String(new Date().getFullYear()),
  firstName: String(S.name || "").split(/\s+/)[0] || "",
  lastName: String(S.name || "").split(/\s+/).slice(1).join(" "),
  projectCount: pad((S.projects || []).length),
  years: years(),
  skillCount: String((S.skills || []).reduce((n, g) => n + (g.items || []).length, 0) || ""),
};

export const P = S.projects || [];

/* Spread n items over rows of at most `max` (1 to 4) on a 12-column grid, as evenly as
   possible: 4 items in one row, 5 as 3 + 2, 7 as 4 + 3. Tablets get two per row with an
   odd last item across both, phones one. Put className="fill-rows" on the list and
   style={fillRows(n, max)[i]} on each item. */
export const fillRows = (n, max = 3) => {
  if (!n) return [];
  const cap = Math.min(Math.max(max, 1), 4), rows = Math.ceil(n / cap), base = Math.floor(n / rows), extra = n % rows;
  const out = [];
  for (let r = 0; r < rows; r++) {
    const k = base + (r < extra ? 1 : 0);
    for (let j = 0; j < k; j++) out.push({ "--span": String(12 / k) });
  }
  return out.map((s, j) => ({ ...s, "--span-md": n % 2 && j === n - 1 ? "12" : "6" }));
};
