// Static site: every page is built to plain HTML in dist/ and served as files by Vercel.
// No inline <script> or <style> may reach the output (the CSP in vercel.json blocks them):
// stylesheets are always external and Vite never inlines assets.
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://calmcampus.app",
  trailingSlash: "always",
  build: { format: "directory", inlineStylesheets: "never" },
  vite: { build: { assetsInlineLimit: 0 } },
  devToolbar: { enabled: false },
  integrations: [
    sitemap({ i18n: { defaultLocale: "en", locales: { en: "en", fr: "fr", nl: "nl" } } }),
  ],
});
