import { basename } from "node:path";
import { fileURLToPath, URL } from "node:url";
import {
  defineConfig,
  loadEnv,
  type Connect,
  type Plugin,
} from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defaultLanguage } from "./src/i18n/messages";
import { localizedMetadata } from "./src/i18n/pageMetadata";
import { pageDocument, pages, type PageName } from "./src/routing/routes";

const project = (path: string) => fileURLToPath(new URL(path, import.meta.url));

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function pageDocuments(): Plugin {
  const serveDocument: Connect.NextHandleFunction = (
    request,
    _response,
    next,
  ) => {
    const url = new URL(request.url || "/", "http://localhost");
    const document = pageDocument(url.pathname);
    if (document) request.url = `${document}${url.search}`;
    next();
  };

  return {
    name: "travel-page-documents",
    transformIndexHtml(html, { filename }) {
      const name = (Object.keys(pages) as PageName[]).find(
        (page) => pages[page].document === `/${basename(filename)}`,
      );
      if (!name) return html;
      const { title, description } = localizedMetadata(defaultLanguage, name);
      return html
        .replace("%PAGE_TITLE%", () => escapeHtml(title))
        .replace("%PAGE_DESCRIPTION%", () => escapeHtml(description));
    },
    configureServer(server) {
      server.middlewares.use(serveDocument);
    },
    configurePreviewServer(server) {
      server.middlewares.use(serveDocument);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "VITE_");
  const target =
    env.VITE_API_TARGET || "https://travel-api-test.chou-test.workers.dev";
  const proxyOptions = {
    target,
    changeOrigin: true,
    secure: true,
    timeout: 15_000,
    proxyTimeout: 15_000,
  };

  return {
    root: project("./src/templates"),
    publicDir: project("./public"),
    appType: "mpa",
    resolve: { alias: [{ find: /^\/main\.tsx$/, replacement: project("./src/main.tsx") }] },
    plugins: [pageDocuments(), react(), tailwindcss()],
    build: {
      outDir: project("./dist"),
      emptyOutDir: true,
      rollupOptions: {
        input: Object.values(pages).map(({ document }) =>
          project(`./src/templates${document}`),
        ),
      },
    },
    server: {
      port: 3000,
      strictPort: true,
      fs: { allow: [project("./")] },
      proxy: {
        "/api": proxyOptions,
        "/v1": proxyOptions,
        "/health": proxyOptions,
        "/ready": proxyOptions,
      },
    },
  };
});
