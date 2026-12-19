/* The words this template adds to the page, in Indonesian and English.
   Content (name, projects, skills…) lives in src/content.js, not here. */
import { ID } from "../../kit";

export const L = ID
  ? { work: ["Lembar", "kontak"], workH: "Karya pilihan.", about: "Tentang", hello: "Halo, saya", skills: "Keahlian", skillsH: "Yang saya kerjakan.",
      xp: "Pengalaman", xpH: "Perjalanan saya.", contact: "Kontak", see: "Lihat karya", talk: "Hubungi", print: "Cetakan", since: "Sejak",
      projects: "Proyek", years: "Tahun belajar", skillsN: "Keahlian", base: "Basis", fields: "Bidang",
      ask: "Punya proyek berikutnya?", write: "Kirim email", receipt: "Kartu nama", name: "Nama", role: "Peran", place: "Lokasi", status: "Status",
      links: "Tautan", index: "Indeks", inks: "4 tinta", edition: "Edisi" }
  : { work: ["Contact", "sheet"], workH: "Selected work.", about: "About", hello: "Hi, I'm", skills: "Skills", skillsH: "What I do.",
      xp: "Experience", xpH: "My journey.", contact: "Contact", see: "See the work", talk: "Get in touch", print: "Print", since: "Since",
      projects: "Projects", years: "Years learning", skillsN: "Skills", base: "Based in", fields: "Fields",
      ask: "Got a next project?", write: "Write to me", receipt: "Calling card", name: "Name", role: "Role", place: "Location", status: "Status",
      links: "Elsewhere", index: "Index", inks: "4 inks", edition: "Edition" };
