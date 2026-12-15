import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { projects } from "./src/data/projects.js";

const SITE = "https://eppm-portfolio.vercel.app";

const escape = (text) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

// Swap a <meta>/<link> value in the built page. Fails the build if the tag isn't there,
// so a change to index.html can't silently break the report pages.
const setTag = (html, pattern, value) => {
  if (!pattern.test(html)) throw new Error(`lab-pages: no match for ${pattern}`);
  return html.replace(pattern, (_, start, end) => `${start}${escape(value)}${end}`);
};

// Writes dist/lab/<id>.html for every lab report, each with its own title, description and URL,
// so a shared link shows that project. Also writes 404.html and sitemap.xml.
function labPages() {
  return {
    name: "lab-pages",
    apply: "build",
    enforce: "post",
    generateBundle(_, bundle) {
      const page = bundle["index.html"];
      if (!page) throw new Error("lab-pages: index.html missing from the build");
      const template = String(page.source);
      const reports = projects.filter((p) => p.report);

      for (const project of reports) {
        const url = `${SITE}/lab/${project.id}`;
        const title = `${project.title} · lab report · Ei Phyu Phyu Mon`;
        let html = template;
        html = setTag(html, /(<title>)[^<]*(<\/title>)/, title);
        html = setTag(html, /(<meta\s+property="og:title"\s+content=")[^"]*(")/, title);
        html = setTag(html, /(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, title);
        html = setTag(html, /(<meta\s+name="description"\s+content=")[^"]*(")/, project.report.aim);
        html = setTag(html, /(<meta\s+property="og:description"\s+content=")[^"]*(")/, project.report.aim);
        html = setTag(html, /(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, project.report.aim);
        html = setTag(html, /(<meta\s+property="og:url"\s+content=")[^"]*(")/, url);
        html = setTag(html, /(<link\s+rel="canonical"\s+href=")[^"]*(")/, url);
        html = setTag(html, /(<meta\s+property="og:type"\s+content=")[^"]*(")/, "article");
        this.emitFile({ type: "asset", fileName: `lab/${project.id}.html`, source: html });
      }

      // Vercel serves 404.html (with a 404 status) for unknown addresses; the app shows its empty slide.
      let missing = setTag(template, /(<title>)[^<]*(<\/title>)/, "Specimen not found · Ei Phyu Phyu Mon");
      missing = missing.replace("<head>", '<head>\n    <meta name="robots" content="noindex" />');
      this.emitFile({ type: "asset", fileName: "404.html", source: missing });

      const urls = ["/", ...reports.map((p) => `/lab/${p.id}`)];
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join("\n")}
</urlset>
`;
      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: sitemap });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), labPages()],
  test: {
    environment: "jsdom",
    setupFiles: ["./src/test/setup.js"],
    css: false,
  },
});
