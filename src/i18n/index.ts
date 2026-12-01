// Languages and helpers shared by every page.
//
// Each page has a folder in src/i18n/ holding one file per language (en.ts, fr.ts, nl.ts).
// en.ts is the source; the other files must have exactly the same shape (TypeScript checks it).
// A page is built in a language as soon as that language's file exists.

export const LOCALES = ["en", "fr", "nl"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";

/** The name of each language, written in that language (for the language switcher). */
export const LANG_NAMES: Record<Locale, string> = { en: "English", fr: "Français", nl: "Nederlands" };

/** Open Graph locale codes. */
export const OG_LOCALE: Record<Locale, string> = { en: "en_GB", fr: "fr_BE", nl: "nl_BE" };

export type Dict<T> = Partial<Record<Locale, T>> & { en: T };

/** Turn import.meta.glob("./*.ts", { eager: true }) of a page folder into { en, fr, nl }. */
export function collect<T>(modules: Record<string, { default: T }>): Dict<T> {
  const out: Partial<Record<Locale, T>> = {};
  for (const [file, mod] of Object.entries(modules)) {
    const lang = file.match(/\/(\w+)\.ts$/)?.[1] as Locale;
    if (LOCALES.includes(lang)) out[lang] = mod.default;
  }
  if (!out.en) throw new Error("every page needs an en.ts");
  return out as Dict<T>;
}

/** The languages a page exists in, in LOCALES order. */
export function languagesOf(dict: Dict<unknown>): Locale[] {
  return LOCALES.filter((l) => l in dict);
}

/** getStaticPaths for a page under src/pages/[...lang]/: English at the root, others under /fr/ and /nl/. */
export function langPaths(dict: Dict<unknown>) {
  return languagesOf(dict).map((lang) => ({
    params: { lang: lang === DEFAULT_LOCALE ? undefined : lang },
    props: { lang },
  }));
}

/** A site path in a language: href("fr", "/universities/") is "/fr/universities/". */
export function href(lang: Locale, path: string): string {
  return lang === DEFAULT_LOCALE ? path : `/${lang}${path}`;
}

/** Page paths that exist in every language. Links to anything else (assets, the dossier, other sites) stay as they are. */
const PAGES = /^\/(?:universities\/|companies\/|app\/|report\/)?(?:[#?].*)?$/;

/** Prefix the site-page links inside a translated HTML string with its language. */
export function localize(html: string, lang: Locale): string {
  if (lang === DEFAULT_LOCALE) return html;
  return html.replace(/href="(\/[^"]*)"/g, (m, path: string) => (PAGES.test(path) ? `href="${href(lang, path)}"` : m));
}
