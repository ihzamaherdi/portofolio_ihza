// Dev-only helper for the template picker.
// While `npm run dev` runs, "Pilih template ini" on the picker page saves the choice
// into src/site.config.js. The picker stays open (so you can keep comparing);
// "Lihat situs" then opens the site in the chosen template.
// Nothing here is part of the built site.
import { existsSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

let savedByPicker = false;
const ok = (s) => typeof s === "string" && /^[a-z0-9][a-z0-9-]*$/.test(s);

export default function portfolio() {
  return {
    name: "portfolio-picker",
    apply: "serve",
    /* Do not reload the open picker when it saves the choice itself. */
    hotUpdate({ file }) {
      if (savedByPicker && file.replace(/\\/g, "/").endsWith("/src/site.config.js")) { savedByPicker = false; return []; }
    },
    configureServer(server) {
      const root = server.config.root;
      server.middlewares.use("/__portfolio/pick", (req, res) => {
        if (req.method !== "POST") { res.statusCode = 405; return res.end(); }
        let body = "";
        req.on("data", (c) => { body += c; if (body.length > 2000) req.destroy(); });
        req.on("end", () => {
          const send = (code, data) => { res.statusCode = code; res.setHeader("content-type", "application/json"); res.end(JSON.stringify(data)); };
          let pick;
          try { pick = JSON.parse(body); } catch { return send(400, { error: "bad json" }); }
          const templates = readdirSync(join(root, "src/templates"), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name);
          if (!ok(pick.template) || !templates.includes(pick.template)) return send(400, { error: "unknown template" });
          if (pick.palette && (!ok(pick.palette) || !existsSync(join(root, "src/palettes", `${pick.palette}.css`)))) return send(400, { error: "unknown palette" });
          savedByPicker = true;
          writeFileSync(join(root, "src/site.config.js"),
            `// Which template and palette this site uses. Set by the template picker or by the skill's finalize script.\n` +
            `// Empty template = the site opens on the template picker.\nexport default ${JSON.stringify({ template: pick.template, palette: pick.palette || "" }, null, 2)};\n`);
          send(200, { ok: true, ...pick });
        });
      });
    },
  };
}
