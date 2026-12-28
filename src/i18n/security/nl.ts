// The security overview (calmcampus.app/nl/security/), in Dutch. Same shape as en.ts.
import type en from "./en";

const nl: typeof en = {
  title: "Beveiliging en privacy | CalmCampus",
  description:
    "Een kort overzicht van privacy en beveiliging bij CalmCampus: waar de iPhone-app gegevens bewaart, hoe onze code gecontroleerd wordt, wie onze sites beheert.",
  ogTitle: "Privacy en beveiliging bij CalmCampus",
  ogDescription:
    "Waar de iPhone-app gegevens bewaart, hoe onze code wordt gecontroleerd en welke dienstverleners onze websites en formulieren laten werken.",
  hero: {
    tag: "Beveiliging",
    title: "Privacy en beveiliging bij CalmCampus",
    lead: "Een kort overzicht voor universiteiten, studentendiensten en bedrijven: waar de iPhone-app gegevens bewaart, hoe onze code wordt gecontroleerd en welke dienstverleners onze websites en formulieren laten werken. Het volledige privacybeleid is de juridische referentie.",
  },
  app: {
    label: "De iPhone-app",
    title: "Bewust op het toestel.",
    paragraphs: [
      "Je antwoorden op de wekelijkse check-in, wat je over je week aanduidt en je instellingen worden alleen op je iPhone bewaard. Er is geen CalmCampus-account en geen CalmCampus-server, en de app doet zelf geen netwerkoproepen. Ze bevat geen analytics, geen tracking en geen advertenties.",
      "Apple Gezondheid is optioneel. Als je het koppelt, leest de app er welzijnsgegevens uit (slaap, activiteit, hart, tijd in daglicht, mindful minuten en Gemoedstoestand), alleen op je iPhone, schrijft ze nooit naar Gezondheid en stuurt ze deze gegevens nergens heen.",
      "Schermtijd lezen is gepland. Het zit niet in de huidige versie van de app.",
      "De iPhone-app komt binnenkort en is nog niet beschikbaar.",
    ],
  },
  code: {
    label: "Onze code",
    title: "Opensourcecode en automatische controles.",
    paragraphs: [
      'Onze code is openbaar op GitHub: <a href="https://github.com/CalmCampus-FV">github.com/CalmCampus-FV</a>.',
      "Onze openbare GitHub-repositories worden gecontroleerd met Aikido Security, dat automatische beveiligingsscans uitvoert, en met SonarQube Cloud, dat doorlopende controles van de codekwaliteit uitvoert. Dit zijn automatische controles van onze code. Het is geen beveiligingsaudit door een derde partij, geen certificering, geen aanbeveling en geen partnerschap.",
    ],
  },
  web: {
    label: "Websites en formulieren",
    title: "Los van de app.",
    paragraphs: [
      "Onze websites (calmcampus.app en docs.calmcampus.app) en onze demo’s in de browser zijn statisch en gebruiken geen cookies, analytics of trackers. Ze worden gehost door Vercel. calmcampus.app toont ook de Review Collector van Trustpilot, een kleine widget met een link om ons te beoordelen. Die wordt van Trustpilot geladen wanneer je een pagina opent, dus Trustpilot ontvangt standaardgegevens van het verzoek, zoals je IP-adres en je browsertype. De widget plaatst geen cookies bij het laden.",
      "Onze formulieren op form.calmcampus.app zijn anders: een formulier stuurt je antwoorden naar een server. Verzoeken lopen via Cloudflare, en de antwoorden worden bewaard in een Supabase-database in Frankfurt, Duitsland. Elk formulier legt vóór de eerste vraag uit wat het bewaart en hoe lang.",
      "Vercel, Cloudflare en Supabase worden alleen gebruikt voor onze websites, onze documenten, onze demo’s en onze formulieren. De iPhone-app gebruikt ze niet: je antwoorden op de check-in, wat je over je week aanduidt, je instellingen en de optionele gegevens uit Apple Gezondheid die de app leest, blijven op je iPhone en worden nooit naar Supabase, Vercel of Cloudflare gestuurd.",
    ],
  },
  status: {
    label: "Waar we staan",
    title: "Status en privacybeleid.",
    text: "CalmCampus is een studentenprototype van Florian Braùn en Hélène David. Er is geen pilootproject, er zijn geen resultaten, geen partners en geen klanten.",
    policy: "Lees het volledige privacybeleid",
    questions:
      'Vragen over privacy of beveiliging: <a href="mailto:contact@calmcampus.app">contact@calmcampus.app</a>.',
  },
  documents: {
    label: "Documenten",
    title: "Al onze documenten.",
    lead: "Onze documenten staan op docs.calmcampus.app. Het privacybeleid en het privacybeleid van CalmTeams zijn de juridische referentie.",
    campus: "CalmCampus",
    teams: "CalmTeams by CalmCampus",
    dossier: { name: "Onderzoeksdossier", note: "pdf, Engelstalig" },
    dataOverview: { name: "Overzicht van de gegevens", note: "pdf, Engelstalig" },
    privacy: { name: "Privacybeleid", note: "Webpagina" },
    teamsPrivacy: { name: "Privacybeleid van CalmTeams", note: "Webpagina" },
    teamsDataOverview: { name: "Overzicht van de gegevens van CalmTeams", note: "pdf, Engelstalig" },
  },
  contact: {
    label: "Vragen",
    title: "Stel ons je vragen over privacy of beveiliging.",
    lead: "We beantwoorden elk bericht.",
  },
};

export default nl;
