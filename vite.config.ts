import { fileURLToPath, URL } from "node:url";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defaultLanguage } from "./src/i18n/messages";
import { localizedMetadata } from "./src/i18n/pageMetadata";

const project = (path: string) => fileURLToPath(new URL(path, import.meta.url));

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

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
    appType: "spa",
    resolve: { alias: [{ find: /^\/main\.tsx$/, replacement: project("./src/main.tsx") }] },
    plugins: [{
      name: "travel-app-metadata",
      transformIndexHtml(html) {
        const { title, description } = localizedMetadata(defaultLanguage, "home");
        return html.replace("%PAGE_TITLE%", escapeHtml(title)).replace("%PAGE_DESCRIPTION%", escapeHtml(description));
      },
    }, react(), tailwindcss()],
    build: {
      outDir: project("./dist"),
      emptyOutDir: true,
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
