// Every page in every language, at desktop, tablet and phone size:
// loads without errors under the production CSP, nothing sticks out sideways, no accessibility
// violations (axe, WCAG 2.2 A and AA), and the header, menu and language switcher work.
import { test as base, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";

const LANGS = ["en", "fr", "nl"] as const;
const PAGES = ["/", "/universities/", "/companies/", "/app/", "/report/", "/security/"];
const url = (lang: string, path: string) => (lang === "en" ? path : `/${lang}${path}`);

// Our documents on docs.calmcampus.app. The privacy policies exist in every language; the PDFs are in English only,
// so their address never gets a language prefix.
const DOCS = "https://docs.calmcampus.app";
const docUrls = (lang: string) => {
  const prefix = lang === "en" ? "" : `/${lang}`;
  return {
    dossier: `${DOCS}/evidence-dossier.pdf`,
    dataOverview: `${DOCS}/data-overview.pdf`,
    privacy: `${DOCS}${prefix}/privacy/`,
    teamsPrivacy: `${DOCS}${prefix}/teams/privacy/`,
    teamsDataOverview: `${DOCS}/teams-data-overview.pdf`,
  };
};

// The headers vercel.json sends with every page (CSP, Permissions-Policy, ...), so the tests see what production serves.
const vercel = JSON.parse(fs.readFileSync(new URL("../vercel.json", import.meta.url), "utf8"));
const HEADERS: Record<string, string> = Object.fromEntries(
  vercel.headers
    .find((h: { source: string }) => h.source === "/(.*)")
    .headers.map((h: { key: string; value: string }) => [h.key.toLowerCase(), h.value]),
);

// Trustpilot's widget, without its servers: the tests must not depend on them. The stand-in does what the real script
// does (swap the link for an iframe from widget.trustpilot.com), so the CSP is still tested for both the script and the frame.
const TRUSTPILOT = "https://widget.trustpilot.com";
const TRUSTPILOT_SCRIPT = `${TRUSTPILOT}/bootstrap/v5/tp.widget.bootstrap.min.js`;
const TRUSTPILOT_STUB = `
  const start = () => document.querySelectorAll(".trustpilot-widget").forEach((box) => {
    const frame = document.createElement("iframe");
    frame.title = "Trustpilot";
    frame.src = "${TRUSTPILOT}/trustboxes/stub/index.html";
    frame.style.cssText = "border:0;width:" + box.dataset.styleWidth + ";height:" + box.dataset.styleHeight;
    box.replaceChildren(frame);
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();`;
const test = base.extend({
  page: async ({ page }, use) => {
    await page.route(`${TRUSTPILOT}/**`, (route) => {
      const address = route.request().url();
      if (address === TRUSTPILOT_SCRIPT)
        return route.fulfill({ contentType: "text/javascript", body: TRUSTPILOT_STUB });
      if (address.startsWith(`${TRUSTPILOT}/trustboxes/`))
        return route.fulfill({
          contentType: "text/html",
          body: '<!doctype html><html lang="en"><title>Trustpilot</title><p>Trustpilot</p></html>',
        });
      return route.abort(); // anything else is unexpected, and open() reports it
    });
    await use(page);
  },
});

/** Serve every HTML document with the production headers and collect anything that goes wrong. */
async function open(page: Page, path: string) {
  const problems: string[] = [];
  await page.route("**/*", async (route) => {
    const request = route.request();
    // fallback(): Trustpilot requests go on to the stand-in above.
    if (request.resourceType() !== "document" || request.url().startsWith(TRUSTPILOT)) return route.fallback();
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

      test("no word is wider than its box and no grid leaves a lone card", async ({ page }, info) => {
        // The phone project is 390px wide; also check the narrowest common phone.
        if (info.project.name === "phone") await page.setViewportSize({ width: 320, height: 800 });
        await open(page, target);
        const issues = await page.evaluate(() => {
          const out: string[] = [];
          const text = "h1,h2,h3,h4,p,li,a,button,dt,dd,th,td,summary,figcaption";
          for (const e of document.querySelectorAll<HTMLElement>(text)) {
            const cs = getComputedStyle(e);
            if (cs.display === "none" || cs.display === "inline" || e.closest(".sr,.skip-link,[aria-hidden=true]"))
              continue;
            if (e.closest("details:not([open]) > :not(summary)")) continue;
            if (e.scrollWidth > e.clientWidth + 1) out.push(`too wide: "${e.textContent!.trim().slice(0, 50)}"`);
          }
          for (const g of document.querySelectorAll<HTMLElement>(
            // The footer lists are vertical by design, so they are not checked here (see the footer test).
            "main :is(.cards, .privacy-grid, .evidence, .contact-cards, .preview-list, .cc-demos, .people)",
          )) {
            const kids = [...g.children].filter((k) => getComputedStyle(k).display !== "none");
            const top = (k: Element) => Math.round(k.getBoundingClientRect().top);
            const cols = kids.filter((k) => top(k) === top(kids[0]!)).length;
            const last = kids[kids.length - 1]!;
            const lastRow = kids.filter((k) => top(k) === top(last)).length;
            if (cols > 1 && lastRow === 1 && last.getBoundingClientRect().width < g.clientWidth * 0.9)
              out.push(`lone card in .${g.className.split(" ")[0]} (${kids.length} cards, ${cols} columns)`);
          }
          return out;
        });
        expect(issues).toEqual([]);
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
          await expect(toggle).toBeFocused();
          // A tap outside the open menu closes it.
          await toggle.click();
          await page.mouse.click(10, page.viewportSize()!.height - 10);
          await expect(toggle).toHaveAttribute("aria-expanded", "false");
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
        // Switching language keeps the section you were on.
        const next = LANGS[(LANGS.indexOf(lang) + 1) % LANGS.length];
        await page.evaluate(() => history.replaceState(null, "", "#contact"));
        await page.locator(`.nav-lang a[hreflang="${next}"]`).click();
        await expect(page).toHaveURL(url(next, path) + "#contact");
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
  // There is no contact section here: "Get in touch" goes to the home page's.
  await expect(page.locator('a[href="#contact"]')).toHaveCount(0);
  await expect(page.locator('.nav a[href="/#contact"]')).toHaveCount(1);
});

test("every booking button opens the booking page in a new tab", async ({ page }) => {
  for (const lang of LANGS) {
    for (const path of ["/universities/", "/companies/"]) {
      await page.goto(url(lang, path));
      for (const area of [".hero-ctas", "#contact .contact-ctas"]) {
        const button = page.locator(`${area} > .btn`).first();
        await expect(button).toHaveAttribute("href", "https://calendar.app.google/NNy3jPpwusD2g5699");
        await expect(button).toHaveAttribute("target", "_blank");
        await expect(button).toHaveAttribute("rel", "noopener");
      }
    }
  }
});

test("the contact section shows the right email address on every page", async ({ page }) => {
  const emails: Record<string, string> = {
    "/companies/": "florian@calmcampus.app",
    "/universities/": "helene@calmcampus.app",
  };
  for (const lang of LANGS) {
    for (const path of PAGES) {
      const email = emails[path] ?? "contact@calmcampus.app";
      await page.goto(url(lang, path));
      const link = page.locator('#contact a[href^="mailto:"]');
      await expect(link, url(lang, path)).toHaveCount(1);
      await expect(link).toHaveAttribute("href", `mailto:${email}`);
      await expect(link).toHaveText(email);
    }
  }
});

test("the companies page links to the general company demo, not the student one", async ({ page }) => {
  const demo: Record<string, string> = {
    en: "https://biz.calmcampus.app/demo/",
    fr: "https://biz.calmcampus.app/demo/?lang=fr",
    nl: "https://biz.calmcampus.app/demo/?lang=nl",
  };
  for (const lang of LANGS) {
    await page.goto(url(lang, "/companies/"));
    await expect(page.locator("#how .cc-demo a")).toHaveAttribute("href", demo[lang]!);
    await expect(page.locator("#demos .cc-demos > li").first().locator("a")).toHaveAttribute("href", demo[lang]!);
    await expect(page.locator('a[href*="uni.calmcampus.app/demo"]')).toHaveCount(0);
  }
});

test("the universities and report pages link to the evidence dossier on docs.calmcampus.app", async ({ page }) => {
  const dossier = "https://docs.calmcampus.app/evidence-dossier.pdf";
  const label: Record<string, string> = {
    en: "Read the evidence dossier (PDF, English)",
    fr: "Lire le dossier de recherche (PDF, en anglais)",
    nl: "Lees het onderzoeksdossier (pdf, Engelstalig)",
  };
  for (const lang of LANGS) {
    for (const [path, area] of [
      ["/universities/", "#research"],
      ["/report/", "#principles"],
    ] as const) {
      await page.goto(url(lang, path));
      const link = page.locator(`${area} a[href*="dossier"]`);
      await expect(link, url(lang, path)).toHaveCount(1);
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute("href", dossier);
      await expect(link).toHaveText(label[lang]!);
    }
  }
  // The old address redirects there (the preview server does not apply vercel.json), and the PDF is not in this repo.
  expect(vercel.redirects).toContainEqual({ source: "/evidence-dossier.pdf", destination: dossier, permanent: true });
  expect(fs.existsSync(new URL("../public/evidence-dossier.pdf", import.meta.url))).toBe(false);
  // No noindex rule in vercel.json.
  expect(JSON.stringify(vercel.headers)).not.toContain("noindex");
});

test("the report and app pages link to the data overview on docs.calmcampus.app", async ({ page }) => {
  const overview = "https://docs.calmcampus.app/data-overview.pdf";
  const label: Record<string, string> = {
    en: "Read the data overview (PDF, English)",
    fr: "Lire l’aperçu des données (PDF, en anglais)",
    nl: "Lees het overzicht van de gegevens (pdf, Engelstalig)",
  };
  for (const lang of LANGS) {
    await page.goto(url(lang, "/report/"));
    const button = page.locator(`#data a[href="${overview}"]`);
    await expect(button, url(lang, "/report/")).toHaveCount(1);
    await expect(button).toBeVisible();
    await expect(button).toHaveText(label[lang]!);
    await page.goto(url(lang, "/app/"));
    // In the page itself; the footer's documents row links it on every page too.
    await expect(page.locator(`main a[href="${overview}"]`), url(lang, "/app/")).toHaveCount(1);
  }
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

test("vercel.json sends HSTS for two years, subdomains included", () => {
  expect(HEADERS["strict-transport-security"]).toBe("max-age=63072000; includeSubDomains");
});

test("old addresses are not pages (they redirect in vercel.json)", async ({ request }) => {
  for (const path of ["/report.html", "/quivr/", "/f/"]) {
    expect((await request.get(path)).status(), path).toBe(404);
  }
});

test("the companies page carries the CalmTeams brand; the nav stays CalmCampus", async ({ page, request }) => {
  const og = "https://calmcampus.app/assets/brand/calmteams-og.png";
  for (const lang of LANGS) {
    const target = url(lang, "/companies/");
    await page.goto(target);
    const lockup = page.locator(".hero img.cc-lockup");
    await expect(lockup, target).toHaveAttribute("alt", "CalmTeams by CalmCampus");
    await expect(lockup).toHaveAttribute("src", "/assets/brand/calmteams-horizontal.svg");
    expect(await lockup.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
    const nav = page.locator(".nav-logo img");
    await expect(nav).toHaveAttribute("src", "/assets/brand/first-sprout-horizontal-color.svg");
    await expect(nav).toHaveAttribute("alt", "CalmCampus");
    const footer = page.locator("footer img");
    await expect(footer).toHaveAttribute("src", "/assets/brand/calmteams-horizontal.svg");
    await expect(footer).toHaveAttribute("alt", "CalmTeams by CalmCampus");
    const icons = await page
      .locator('link[rel="icon"], link[rel="apple-touch-icon"]')
      .evaluateAll((links) => links.map((l) => l.getAttribute("href") ?? ""));
    expect(icons.length).toBe(6);
    for (const icon of icons) expect(icon, target).toMatch(/^\/assets\/brand\/calmteams-/);
    await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveAttribute(
      "href",
      "/assets/brand/calmteams-app-icon-180.png",
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", og);
    await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute("content", "1200");
    await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute("content", "630");
    await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute("content", /^CalmTeams by CalmCampus/);
    await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute("content", "CalmCampus");
  }
  const image = await request.get(new URL(og).pathname);
  expect(image.status()).toBe(200);
  expect(image.headers()["content-type"]).toBe("image/png");
});

test("every other page keeps the CalmCampus icons, share image and footer logo", async ({ page }) => {
  for (const lang of LANGS) {
    for (const path of PAGES.filter((p) => p !== "/companies/")) {
      const target = url(lang, path);
      await page.goto(target);
      const icons = await page
        .locator('link[rel="icon"], link[rel="apple-touch-icon"]')
        .evaluateAll((links) => links.map((l) => l.getAttribute("href") ?? ""));
      expect(icons, target).toContain("/assets/brand/first-sprout-app-icon-180.png");
      expect(
        icons.filter((i) => i.includes("calmteams")),
        target,
      ).toEqual([]);
      await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
        "content",
        "https://calmcampus.app/assets/og-image.png",
      );
      await expect(page.locator("footer img")).toHaveAttribute(
        "src",
        "/assets/brand/first-sprout-horizontal-color.svg",
      );
    }
  }
});

test("every page links to the privacy policy on docs.calmcampus.app, and the app page points to it", async ({
  page,
}) => {
  const label: Record<string, string> = { en: "Privacy", fr: "Confidentialité", nl: "Privacy" };
  const policy = (lang: string) => `https://docs.calmcampus.app${lang === "en" ? "" : `/${lang}`}/privacy/`;
  for (const lang of LANGS) {
    for (const path of PAGES) {
      await page.goto(url(lang, path));
      const link = page.locator(`footer a[href="${policy(lang)}"]`);
      await expect(link, url(lang, path)).toHaveCount(1);
      await expect(link).toHaveText(label[lang]!);
    }
    await page.goto(url(lang, "/app/"));
    await expect(page.locator(`#data a[href="${policy(lang)}"]`)).toHaveCount(1);
    // The policy lives in CalmDocs: the old address redirects there (the preview server does not apply vercel.json).
    const prefix = lang === "en" ? "" : `/${lang}`;
    for (const source of [`${prefix}/privacy/`, `${prefix}/privacy`])
      expect(vercel.redirects).toContainEqual({ source, destination: policy(lang), permanent: true });
  }
  expect(fs.existsSync(new URL("../src/pages/[...lang]/privacy.astro", import.meta.url))).toBe(false);
});

test("the security page links to the privacy policy in its language", async ({ page }) => {
  const policy = (lang: string) => `https://docs.calmcampus.app${lang === "en" ? "" : `/${lang}`}/privacy/`;
  for (const lang of LANGS) {
    const target = url(lang, "/security/");
    await page.goto(target);
    const link = page.locator(`#status a[href="${policy(lang)}"]`);
    await expect(link, target).toHaveCount(1);
    await expect(link).toBeVisible();
  }
});

const FOOTER_DOCS: Record<string, string[]> = {
  en: [
    "Evidence dossier (PDF, English)",
    "Data overview (PDF, English)",
    "CalmTeams privacy policy",
    "CalmTeams data overview (PDF, English)",
  ],
  fr: [
    "Dossier de recherche (PDF, en anglais)",
    "Aperçu des données (PDF, en anglais)",
    "Politique de confidentialité de CalmTeams",
    "Aperçu des données de CalmTeams (PDF, en anglais)",
  ],
  nl: [
    "Onderzoeksdossier (pdf, Engelstalig)",
    "Overzicht van de gegevens (pdf, Engelstalig)",
    "Privacybeleid van CalmTeams",
    "Overzicht van de gegevens van CalmTeams (pdf, Engelstalig)",
  ],
};

test("the security page lists all five documents, with the right address for each language", async ({ page }) => {
  const names: Record<string, string[]> = {
    en: ["Evidence dossier", "Data overview", "Privacy policy", "CalmTeams privacy policy", "CalmTeams data overview"],
    fr: [
      "Dossier de recherche",
      "Aperçu des données",
      "Politique de confidentialité",
      "Politique de confidentialité de CalmTeams",
      "Aperçu des données de CalmTeams",
    ],
    nl: [
      "Onderzoeksdossier",
      "Overzicht van de gegevens",
      "Privacybeleid",
      "Privacybeleid van CalmTeams",
      "Overzicht van de gegevens van CalmTeams",
    ],
  };
  for (const lang of LANGS) {
    const target = url(lang, "/security/");
    await page.goto(target);
    const docs = docUrls(lang);
    const links = page.locator("#documents .doc-list a");
    expect(await links.evaluateAll((as) => as.map((a) => a.getAttribute("href"))), target).toEqual([
      docs.dossier,
      docs.dataOverview,
      docs.privacy,
      docs.teamsPrivacy,
      docs.teamsDataOverview,
    ]);
    expect(await links.allTextContents(), target).toEqual(names[lang]);
    for (const i of [0, 1, 4]) {
      await expect(links.nth(i)).toHaveAttribute("hreflang", "en");
      await expect(links.nth(i)).toHaveAttribute("type", "application/pdf");
    }
    for (const i of [2, 3]) await expect(links.nth(i)).not.toHaveAttribute("type", /pdf/);
    await expect(page.locator("#documents h2")).toHaveCount(1);
    await expect(page.locator("#documents h3")).toHaveText(["CalmCampus", "CalmTeams by CalmCampus"]);
  }
});

test("the companies page links the CalmTeams privacy policy and data overview in its privacy section", async ({
  page,
}) => {
  for (const lang of LANGS) {
    const target = url(lang, "/companies/");
    await page.goto(target);
    const docs = docUrls(lang);
    const policy = page.locator(`#privacy a[href="${docs.teamsPrivacy}"]`);
    await expect(policy, target).toHaveCount(1);
    await expect(policy).toBeVisible();
    const overview = page.locator(`#privacy a[href="${docs.teamsDataOverview}"]`);
    await expect(overview, target).toHaveCount(1);
    await expect(overview).toBeVisible();
    await expect(overview).toHaveAttribute("hreflang", "en");
    await expect(overview).toHaveAttribute("type", "application/pdf");
  }
});

test("the footer has three columns: the logo links home, then the site pages, then our profiles", async ({
  page,
}, info) => {
  const policy = (lang: string) => `https://docs.calmcampus.app${lang === "en" ? "" : `/${lang}`}/privacy/`;
  const profiles = [
    "https://www.linkedin.com/company/calmcampus-fv",
    "https://www.instagram.com/calmcampusfv",
    "https://github.com/CalmCampus-FV",
    "https://huggingface.co/CalmCampus",
  ];
  const hrefs = (selector: string) =>
    page.locator(selector).evaluateAll((links) => links.map((a) => a.getAttribute("href")));
  for (const lang of LANGS) {
    for (const path of PAGES) {
      const where = url(lang, path);
      await page.goto(where);
      // Logo, pages, profiles, the documents row, the Trustpilot widget and the disclaimer, in that order; no column titles.
      const columns = await page
        .locator(".footer-inner > *")
        .evaluateAll((kids) => kids.map((k) => k.className.split(" ").at(-1)));
      expect(columns, where).toEqual([
        "footer-logo",
        "footer-pages",
        "footer-social",
        "footer-docs",
        "footer-trustpilot",
        "footer-copy",
      ]);
      await expect(page.locator("footer :is(h1, h2, h3, h4, h5, h6)"), where).toHaveCount(0);
      await expect(page.locator(".footer-logo")).toHaveAttribute("href", url(lang, "/"));
      expect(await hrefs(".footer-pages a"), where).toEqual([
        ...["/universities/", "/companies/", "/app/", "/report/"].map((p) => url(lang, p)),
        "#contact",
        policy(lang),
        url(lang, "/security/"),
      ]);
      expect(await hrefs(".footer-social a"), where).toEqual(profiles);
      for (const link of await page.locator(".footer-social a").all()) {
        await expect(link).toHaveAttribute("target", "_blank");
        await expect(link).toHaveAttribute("rel", /\bnoopener\b/);
        await expect(link).toHaveAttribute("rel", /\bnoreferrer\b/);
      }
      for (const profile of profiles) await expect(page.locator(`footer a[href="${profile}"]`)).toHaveCount(1);
      await expect(page.locator("footer [data-disclaimer]")).not.toBeEmpty();
      // The documents row: the four documents not already in the site links, in this order, in English for the PDFs.
      const docs = docUrls(lang);
      const docLinks = page.locator(".footer-docs a");
      expect(await hrefs(".footer-docs a"), where).toEqual([
        docs.dossier,
        docs.dataOverview,
        docs.teamsPrivacy,
        docs.teamsDataOverview,
      ]);
      expect(await docLinks.allTextContents(), where).toEqual(FOOTER_DOCS[lang]);
      for (const i of [0, 1, 3]) {
        await expect(docLinks.nth(i)).toHaveAttribute("hreflang", "en");
        await expect(docLinks.nth(i)).toHaveAttribute("type", "application/pdf");
      }
      await expect(page.locator(".footer-docs")).toHaveAttribute(
        "aria-label",
        lang === "nl" ? "Documenten" : "Documents",
      );
      // The privacy policy stays in the site links only.
      await expect(page.locator(`footer a[href="${policy(lang)}"]`), where).toHaveCount(1);
      // Side by side on desktop and tablet; on phones the logo, the site links and the profiles stack.
      const [logo, pages, social, docsRow, trustpilot, copy] = await page
        .locator(".footer-inner > *")
        .evaluateAll((kids) => kids.map((k) => k.getBoundingClientRect().toJSON() as DOMRect));
      if (info.project.name === "phone") {
        expect(logo!.bottom, where).toBeLessThanOrEqual(pages!.top);
        expect(pages!.bottom, where).toBeLessThanOrEqual(social!.top);
      } else {
        expect(logo!.right, where).toBeLessThan(pages!.left);
        expect(pages!.top, where).toBe(social!.top);
        expect(pages!.right, where).toBeLessThan(social!.left);
      }
      expect(copy!.top, where).toBeGreaterThanOrEqual(Math.max(logo!.bottom, pages!.bottom, social!.bottom));
      expect(docsRow!.top, where).toBeGreaterThanOrEqual(Math.max(logo!.bottom, pages!.bottom, social!.bottom));
      expect(docsRow!.bottom, where).toBeLessThanOrEqual(trustpilot!.top);
      expect(trustpilot!.bottom, where).toBeLessThanOrEqual(copy!.top);
      // The Organization data names the same profiles.
      const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
      const org = blocks
        .flatMap((b) => JSON.parse(b)["@graph"] ?? [JSON.parse(b)])
        .find((d: { "@type": string }) => d["@type"] === "Organization");
      expect(org?.sameAs, `${where} sameAs`).toEqual(expect.arrayContaining(profiles));
    }
  }
});

test("the Trustpilot widget is in every footer and on the app page, and loads under the CSP", async ({ page }) => {
  const locale: Record<string, string> = { en: "en-US", fr: "fr-FR", nl: "nl-NL" };
  for (const lang of LANGS) {
    for (const path of ["/", "/app/"]) {
      const target = url(lang, path);
      const problems = await open(page, target);
      const boxes = page.locator(".trustpilot-widget");
      await expect(boxes, target).toHaveCount(path === "/app/" ? 2 : 1);
      await expect(page.locator("footer .trustpilot-widget"), target).toHaveCount(1);
      await expect(page.locator("main .app-trustpilot .trustpilot-widget"), target).toHaveCount(
        path === "/app/" ? 1 : 0,
      );
      for (const box of await boxes.all()) {
        await expect(box).toHaveAttribute("data-locale", locale[lang]!);
        await expect(box).toHaveAttribute("data-template-id", "56278e9abfbbba0bdcd568bc");
        await expect(box).toHaveAttribute("data-businessunit-id", "6b32b582881e5da30f3b8809");
        // The frame really loaded: a frame the CSP blocks has no such text.
        await expect(box.frameLocator("iframe").getByText("Trustpilot")).toBeVisible();
      }
      expect(problems, target).toEqual([]);
      page.removeAllListeners(); // open() adds its own on every call
    }
  }
});

test("without Trustpilot's script (blocked or offline), a plain link stays in its place", async ({ page }) => {
  const label: Record<string, string> = {
    en: "Review us on Trustpilot",
    fr: "Évaluez-nous sur Trustpilot",
    nl: "Beoordeel ons op Trustpilot",
  };
  await page.route(`${TRUSTPILOT}/**`, (route) => route.abort());
  for (const lang of LANGS) {
    for (const path of PAGES) {
      const target = url(lang, path);
      await page.goto(target);
      const links = page.locator(".trustpilot-widget > a");
      await expect(links, target).toHaveCount(path === "/app/" ? 2 : 1);
      for (const link of await links.all()) {
        await expect(link).toBeVisible();
        await expect(link).toHaveText(label[lang]!);
        await expect(link).toHaveAttribute("href", "https://www.trustpilot.com/review/calmcampus.app");
        await expect(link).toHaveAttribute("rel", "noopener noreferrer");
      }
    }
  }
});

test("the founder's book is on the home and app pages, and not on the university and company pages", async ({
  page,
}) => {
  const book = "https://www.amazon.com/dp/B0HY9997DR";
  for (const lang of LANGS) {
    for (const path of ["/", "/app/"]) {
      const target = url(lang, path);
      await page.goto(target);
      await expect(page.locator(".founder-book"), target).toHaveCount(1);
      await expect(page.locator(".founder-book cite")).toHaveText(
        "Notice It Early: A Student's Guide to Stress, Sleep, Exams and Asking for Help",
      );
      const link = page.locator(".founder-book a");
      await expect(link, target).toHaveCount(1);
      await expect(link).toBeVisible();
      await expect(link).toHaveAttribute("href", book);
      await expect(link).toHaveAttribute("hreflang", "en");
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", /\bnoopener\b/);
      expect((await link.boundingBox())!.height, `${target} tap target`).toBeGreaterThanOrEqual(44);
    }
    for (const path of ["/universities/", "/companies/"]) {
      const target = url(lang, path);
      await page.goto(target);
      await expect(page.locator(".founder-book"), target).toHaveCount(0);
      await expect(page.locator(`a[href="${book}"]`), target).toHaveCount(0);
    }
  }
});
