import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { TRANSLATIONS } from "./src/data/translations.js";

const escapeHtml = value =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

// Le titre et la meta description viennent de `src/data/translations.js`.
// Le HTML statique reçoit la version française ; App.jsx les met à jour au
// changement de langue.
function localizedMeta() {
  return {
    name: "irisi-localized-meta",
    transformIndexHtml(html) {
      const meta = TRANSLATIONS.fr.meta;
      return html
        .replaceAll("{{meta.title}}", escapeHtml(meta.title))
        .replaceAll("{{meta.description}}", escapeHtml(meta.description));
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), localizedMeta()],
});
