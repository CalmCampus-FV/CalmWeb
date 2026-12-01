// The research index (research/index.csv), read at build time.
// Pages cite a source by its id; the build fails if the id is not in the index.
import csv from "../../research/index.csv?raw";

export interface Source {
  id: number;
  authors: string;
  year: string;
  title: string;
  journal: string;
  url: string;
}

function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [],
    field = "",
    quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") {
      row.push(field);
      field = "";
    } else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      field = "";
      if (row.some((f) => f !== "")) rows.push(row);
      row = [];
    } else field += c;
  }
  if (field || row.length) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}

const [header, ...rows] = parseCsv(csv);
const col = (name: string) => {
  const i = header.indexOf(name);
  if (i < 0) throw new Error(`research/index.csv has no "${name}" column`);
  return i;
};
const [ID, AUTHORS, YEAR, TITLE, JOURNAL, DOI, URL_] = ["id", "authors", "year", "title", "journal", "DOI", "URL"].map(
  col,
);

export const sources = new Map<number, Source>(
  rows.map((r) => {
    const id = Number(r[ID]);
    const url = r[URL_] || (r[DOI] ? `https://doi.org/${r[DOI]}` : "");
    return [id, { id, authors: r[AUTHORS], year: r[YEAR], title: r[TITLE], journal: r[JOURNAL], url }];
  }),
);

export function source(id: number): Source {
  const s = sources.get(id);
  if (!s) throw new Error(`Cited source ${id} is not in research/index.csv`);
  if (!s.url) throw new Error(`Source ${id} in research/index.csv has no URL or DOI`);
  return s;
}

/** "Bruffaerts et al., <em>Journal of Affective Disorders</em>, 2018" */
export function defaultLabel(s: Source): string {
  const first = s.authors.split(",")[0].trim();
  const many = s.authors.includes("&") || s.authors.split(",").length > 2;
  return `${first}${many ? " et al." : ""}, <em>${s.journal}</em>, ${s.year}`;
}
