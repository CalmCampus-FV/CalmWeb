// The security overview (calmcampus.app/security/), for data protection officers, student services and
// company reviewers. It summarises; the privacy policy (docs.calmcampus.app/privacy/) stays the legal reference.
// Strings may hold inline HTML (<a>). Links to site pages are written in English and get the language prefix automatically.
export default {
  title: "Security and privacy | CalmCampus",
  description:
    "A short overview of privacy and security at CalmCampus: where the iPhone app keeps data, how our code is checked, and who runs our websites and forms.",
  ogTitle: "Privacy and security at CalmCampus",
  ogDescription:
    "Where the iPhone app keeps data, how our code is checked, and which providers run our websites and forms.",
  hero: {
    tag: "Security",
    title: "Privacy and security at CalmCampus",
    lead: "A short overview for universities, student services and companies: where the iPhone app keeps data, how our code is checked, and which providers run our websites and forms. The full privacy policy is the legal reference.",
  },
  app: {
    label: "The iPhone app",
    title: "On-device by design.",
    paragraphs: [
      "Your weekly check-in answers, what you mark about your week and your settings are saved only on your iPhone. There is no CalmCampus account and no CalmCampus server, and the app makes no network calls of its own. It has no analytics, no tracking and no ads.",
      "Apple Health is optional. If you connect it, the app reads wellbeing data from it (sleep, activity, heart, time in daylight, mindful minutes and State of Mind) on your iPhone only, never writes to Health and never sends this data anywhere.",
      "Reading screen time is planned. It is not in the current version of the app.",
      "The iPhone app is coming soon and is not available yet.",
    ],
  },
  code: {
    label: "Our code",
    title: "Open-source code and automated checks.",
    paragraphs: [
      'Our code is public on GitHub: <a href="https://github.com/CalmCampus-FV">github.com/CalmCampus-FV</a>.',
      "Our public GitHub repositories are checked with Aikido Security, which runs automated security scans, and with SonarQube Cloud, which runs continuous code quality checks. These are automated checks of our code. They are not a third-party security audit, a certification, an endorsement or a partnership.",
    ],
  },
  web: {
    label: "Websites and forms",
    title: "Separate from the app.",
    paragraphs: [
      "Our websites (calmcampus.app and docs.calmcampus.app) and our browser demos are static and use no cookies, analytics or trackers. They are hosted by Vercel. calmcampus.app also shows the Trustpilot Review Collector, a small widget with a link to review us. It loads from Trustpilot when you open a page, so Trustpilot receives standard request data, such as your IP address and browser type. The widget sets no cookies when it loads.",
      "Our forms at form.calmcampus.app are different: a form sends your answers to a server. Requests go through Cloudflare, and the answers are stored in a Supabase database in Frankfurt, Germany. Every form explains what it stores, and for how long, before the first question.",
      "Vercel, Cloudflare and Supabase are used only for our websites, our documents, our demos and our forms. The iPhone app does not use them: your check-in answers, what you mark about your week, your settings and the optional Apple Health data the app reads stay on your iPhone and are never sent to Supabase, Vercel or Cloudflare.",
    ],
  },
  status: {
    label: "Where we stand",
    title: "Status and privacy policy.",
    text: "CalmCampus is a student prototype by Florian Braùn and Hélène David. There is no pilot, no results, no partners and no customers.",
    /** The button to the full privacy policy (PRIVACY_URL in src/lib/links.ts). */
    policy: "Read the full privacy policy",
    questions:
      'Questions about privacy or security: <a href="mailto:contact@calmcampus.app">contact@calmcampus.app</a>.',
  },
  documents: {
    label: "Documents",
    title: "All our documents.",
    lead: "Our documents are on docs.calmcampus.app. The privacy policies are the legal reference.",
    /** Group names: the product names, the same in every language. */
    campus: "CalmCampus",
    teams: "CalmTeams by CalmCampus",
    /** Each document: its name (the link) and a short note on its format. The addresses are in src/lib/links.ts. */
    dossier: { name: "Evidence dossier", note: "PDF, English" },
    dataOverview: { name: "Data overview", note: "PDF, English" },
    privacy: { name: "Privacy policy", note: "Web page" },
    teamsPrivacy: { name: "CalmTeams privacy policy", note: "Web page" },
    teamsDataOverview: { name: "CalmTeams data overview", note: "PDF, English" },
  },
  contact: {
    label: "Questions",
    title: "Ask us about privacy or security.",
    lead: "We reply to every message.",
  },
};
