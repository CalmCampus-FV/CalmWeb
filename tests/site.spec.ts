// Every page in every language, at desktop, tablet and phone size:
// loads without errors under the production CSP, nothing sticks out sideways, no accessibility
// violations (axe, WCAG 2.2 A and AA), and the header, menu and language switcher work.
import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";

const LANGS = ["en", "fr", "nl"] as const;
const PAGES = ["/", "/universities/", "/companies/", "/app/", "/report/"];
const url = (lang: string, path: string) => (lang === "en" ? path : `/${lang}${path}`);

// The headers vercel.json sends with every page (CSP, Permissions-Policy, ...), so the tests see what production serves.
const vercel = JSON.parse(fs.readFileSync(new URL("../vercel.json", import.meta.url), "utf8"));
const HEADERS: Record<string, string> = Object.fromEntries(
  vercel.headers
    .find((h: { source: string }) => h.source === "/(.*)")
    .headers.map((h: { key: string; value: string }) => [h.key.toLowerCase(), h.value]),
);

/** Serve every HTML document with the production headers and collect anything that goes wrong. */
async function open(page: Page, path: string) {
  const problems: string[] = [];
  await page.route("**/*", async (route) => {
    if (route.request().resourceType() !== "document") return route.continue();
    const response = await route.fetch();
    await route.fulfill({ response, headers: { ...response.headers(), ...HEADERS } });
  });
  page.on("console", (m) => {
    if (m.type() === "error" || m.type() === "warning") problems.push(`console: ${m.text()}`);
  });
  page.on("pageerror", (e) => problems.push(`page error: ${e.message}`));
  page.on("requestfailed", (r) => problems.push(`failed: ${r.url()}`));
  page.on("response", (r) => {
    if (r.status() >= 400) problems.push(`${r.status()}: ${r.url()}`);
  });
  const response = await page.goto(path);
  expect(response?.status(), path).toBe(200);
  await page.evaluate(() => document.fonts.ready);
  return problems;
}

for (const lang of LANGS) {
  for (const path of PAGES) {
    const target = url(lang, path);

    test.describe(target, () => {
      test("loads cleanly under the CSP and nothing overflows", async ({ page }) => {
        const problems = await open(page, target);
        await expect(page.locator("html")).toHaveAttribute("lang", lang);
        await expect(page.locator("h1")).toHaveCount(1);
        await expect(page.locator("footer [data-disclaimer]")).not.toBeEmpty();
        const overflow = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(overflow, "page scrolls sideways").toBeLessThanOrEqual(0);
        expect(problems).toEqual([]);
      });

      test("has no accessibility violations", async ({ page }) => {
        await open(page, target);
        // Open every <details> so their content is checked too.
        await page.evaluate(() => document.querySelectorAll("details").forEach((d) => (d.open = true)));
        const { violations } = await new AxeBuilder({ page })
          .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
          .analyze();
        const summary = violations.map(
          (v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`,
        );
        expect(summary).toEqual([]);
      });

      test("the skip link is the first stop and jumps past the header", async ({ page }) => {
        await open(page, target);
        await page.keyboard.press("Tab");
        const skip = page.locator(".skip-link");
        await expect(skip).toBeFocused();
        await expect(skip).toBeInViewport();
        await page.keyboard.press("Enter");
        await page.keyboard.press("Tab");
        const insideMain = await page.evaluate(() => !!document.activeElement?.closest("main"));
        expect(insideMain, "after the skip link, focus moves into <main>").toBe(true);
      });

      test("header, menu and language switcher work", async ({ page }) => {
        await open(page, target);
        const toggle = page.locator(".nav-toggle");
        const links = page.locator(".nav-links");
        if (await toggle.isVisible()) {
          // Narrow screens: the menu button opens and closes the nav.
          await expect(links).toBeHidden();
          await toggle.click();
          await expect(toggle).toHaveAttribute("aria-expanded", "true");
          await expect(links).toBeVisible();
          await page.keyboard.press("Escape");
          await expect(toggle).toHaveAttribute("aria-expanded", "false");
          await expect(links).toBeHidden();
          await toggle.click();
        } else {
          await expect(toggle).toBeHidden();
          // The header stays on one line.
          const box = await page.locator(".nav-inner").boundingBox();
          expect(box!.height).toBeLessThanOrEqual(80);
          for (const a of await page.locator(".nav-links > li > a").all()) {
            const h = (await a.boundingBox())!.height;
            expect(h, `"${await a.textContent()}" wraps`).toBeLessThan(30);
          }
        }
        // Each language link leads to the same page in that language.
        for (const other of LANGS) {
          const link = page.locator(`.nav-lang a[hreflang="${other}"]`);
          await expect(link).toHaveAttribute("href", url(other, path));
        }
        const next = LANGS[(LANGS.indexOf(lang) + 1) % LANGS.length];
        await page.locator(`.nav-lang a[hreflang="${next}"]`).click();
        await expect(page).toHaveURL(url(next, path));
        await expect(page.locator("html")).toHaveAttribute("lang", next);
      });
    });
  }
}

test("a missing address gets the branded 404 page, kept out of search results", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist/");
  expect(response?.status()).toBe(404);
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await expect(page.locator('a[href="/fr/"]')).toBeVisible();
  await expect(page.locator('a[href="/nl/"]')).toBeVisible();
});

test("structured data is valid on every page", async ({ page }) => {
  for (const lang of LANGS) {
    for (const path of PAGES) {
      await page.goto(url(lang, path));
      const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
      const types = blocks.flatMap((b) => {
        const data = JSON.parse(b); // throws on invalid JSON
        return (data["@graph"] ?? [data]).map((d: { "@type": string }) => d["@type"]);
      });
      if (path === "/") expect(types).toEqual(expect.arrayContaining(["Organization", "WebSite"]));
      else expect(types, `${url(lang, path)} breadcrumb`).toContain("BreadcrumbList");
      if (path === "/app/") expect(types).toContain("FAQPage");
    }
  }
});

test("old addresses are not pages (they redirect in vercel.json)", async ({ request }) => {
  for (const path of ["/report.html", "/quivr/", "/f/"]) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
});
