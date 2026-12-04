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
    sitemap({
      i18n: { defaultLocale: "en", locales: { en: "en", fr: "fr", nl: "nl" } },
      // Add an x-default alternate (the English page), as the <head> of every page does.
      serialize(item) {
        const en = item.links?.find((l) => l.lang === "en");
        // The language versions share one links array, so build a new one rather than push to it.
        if (en) return { ...item, links: [...item.links, { lang: "x-default", url: en.url }] };
        return item;
      },
    }),
  ],
});
