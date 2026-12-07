// The impact report (calmcampus.app/nl/report/). Strings may hold inline HTML (<em>, <strong>, <a>).
// Links to site pages are written in English ("/report/") and get the language prefix automatically.
import type en from "./en";

const nl: typeof en = {
  title: "Impactrapport | CalmCampus",
  description:
    "De principes waarop CalmCampus gebouwd is: antwoorden blijven op je telefoon, geen accounts, geen analytics, welzijn en geen diagnose. Er zijn nog geen resultaten.",
  ogTitle: "Impactrapport van CalmCampus",
  ogDescription:
    "De principes waarop CalmCampus gebouwd is, en wat we graag zouden testen. Er zijn nog geen resultaten.",
  hero: {
    tags: ["Impactrapport", "Bijgewerkt in december 2026"],
    title: "Onze inzet voor welzijn.",
    lead: "Technologie hoort te werken voor wie ze gebruikt, niet op die persoon te teren. Dit zijn de principes waarop CalmCampus gebouwd is, welke gegevens de eerste versie gebruikt en wat we graag zouden testen. Er zijn nog geen resultaten.",
  },
  principles: {
    label: "Principes",
    title: "Vijf dingen waar we ons aan houden.",
    lead: "Elk ervan beschrijft de eerste versie van de app, een wekelijkse check-in. Als dat verandert, verandert deze pagina mee.",
    cards: [
      {
        icon: "phone",
        terra: false,
        title: "Bewust op je telefoon",
        text: "Antwoorden op de check-in worden op het toestel bewaard. De app heeft geen server om ze naartoe te sturen.",
        bullets: [
          "Antwoorden worden op de telefoon bewaard",
          "Je hebt geen account, naam of e-mailadres nodig om de app te gebruiken",
        ],
      },
      {
        icon: "shield",
        terra: true,
        title: "Geen accounts, geen analytics",
        text: "We gebruiken geen advertentienetwerken, trackers of analysediensten.",
        bullets: ["Geen advertentie-ID’s", "Geen gebruiks- of crashanalyses"],
      },
      {
        icon: "moon",
        terra: false,
        title: "Licht, en altijd over te slaan",
        text: "De wekelijkse check-in duurt minder dan een minuut. Je kunt elke vraag overslaan.",
        bullets: ["Vier ja-of-neevragen", "Geen klinische vragenlijsten en geen scores"],
      },
      {
        icon: "users",
        terra: true,
        title: "Welzijn, geen diagnose",
        text: "Wij zijn studenten, geen zorgprofessionals. CalmCampus stelt geen diagnose en behandelt niet.",
        bullets: [
          "Eenvoudige, rustige bewoording",
          "Geen medisch hulpmiddel",
          "We raden je sterk aan om met een arts of je studentenondersteuning te praten",
        ],
      },
      {
        icon: "activity",
        terra: false,
        title: "Eerst testen, dan opschalen",
        text: "We onderbouwen onze aanpak met gepubliceerd onderzoek en zeggen duidelijk wat niet bewezen is.",
        bullets: [
          "35 studies en rapporten doorgenomen in ons onderzoeksdossier",
          "We willen graag testen of de app helpt",
          "We willen resultaten openlijk delen, ook ongunstige",
        ],
      },
    ],
  },
  data: {
    label: "Gegevens en privacy",
    title: "Wat de app gebruikt, en wat hij nooit aanraakt.",
    lead: "Alles wat de app volgens het ontwerp zou verwerken, staat hier, met de plek waar het bewaard zou worden.",
    columns: { signal: "Gegeven", why: "Waarom", where: "Waar het staat", status: "Status" },
    rows: [
      {
        signal: "Antwoorden op de check-in",
        why: "Om je resultaat van de week en je vorige weken te tonen",
        where: "Bewaard op je telefoon",
        status: "Op je telefoon",
        ok: true,
      },
      {
        signal: "Naam, e-mailadres of account",
        why: "Niet nodig",
        where: "Niet verzameld",
        status: "Nooit verzameld",
        ok: false,
      },
      {
        signal: "Gezondheidsgegevens, schermtijd, slaap, stappen en locatie",
        why: "Zouden je eigen antwoorden aanvullen tot een algemeen beeld van je week",
        where: "Zouden alleen op je telefoon verwerkt worden",
        status: "Gepland",
        ok: "planned",
      },
      {
        signal: "Contacten of agenda",
        why: "Niet nodig",
        where: "Niet verzameld",
        status: "Nooit verzameld",
        ok: false,
      },
      { signal: "Advertentie-ID’s", why: "Niet nodig", where: "Niet verzameld", status: "Nooit verzameld", ok: false },
      {
        signal: "Analytics of crashrapporten",
        why: "Niet nodig",
        where: "Niet ingebouwd in de app",
        status: "Niet ingebouwd",
        ok: false,
      },
    ],
  },
  measure: {
    label: "Wat we graag zouden testen",
    title: "Verantwoording aan het bewijs, niet aan gebruikscijfers.",
    lead: "Succes zou voor ons betekenen dat mensen zich beter ondersteund voelen, niet dat ze meer tijd in de app doorbrengen. Dit zijn vragen die we graag zouden testen, met de juiste partners.",
    items: [
      { title: "Betrokkenheid", text: "Houden mensen de check-in vol, en waardoor stoppen ze?" },
      { title: "Welzijn", text: "Wat verandert er over een semester, in vergelijking met een vergelijkingsgroep?" },
      {
        title: "Ondersteuning bereiken",
        text: "Maakt de app ondersteuning makkelijker of moeilijker bereikbaar? Dat weten we nog niet.",
      },
      {
        title: "Veiligheid",
        text: "Hoe vaak voelt iemand zich slechter na een check-in, en hoe zouden we dat moeten opvolgen?",
      },
    ],
    foot: 'Er is niets gepland en er zijn nog geen resultaten. Lees ons <a href="/evidence-dossier.pdf" target="_blank" rel="noopener">onderzoeksdossier (in het Engels)<span class="sr"> (opent in een nieuw tabblad)</span></a> voor het onderzoek hierachter.',
  },
  contact: {
    label: "Vragen",
    title: "Vraag ons er gerust alles over.",
    lead: "Over onze principes, hoe we met gegevens omgaan of hoe we impact graag zouden meten. We beantwoorden elk bericht.",
  },
};

export default nl;
