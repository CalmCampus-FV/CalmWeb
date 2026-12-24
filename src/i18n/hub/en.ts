// The hub (calmcampus.app/). Strings may hold inline HTML (<em>, <strong>, <a>).
// Links to site pages are written in English ("/report/") and get the language prefix automatically.
export default {
  title: "CalmCampus in Leuven: a private weekly check-in for university students",
  description:
    "CalmCampus is a short weekly wellbeing check-in for university students, started in Leuven. It takes less than a minute, and answers stay on the phone. For universities, for companies, and the app.",
  ogDescription:
    "A short weekly check-in where answers stay on your phone. For universities, for companies, and the app.",
  orgDescription:
    "CalmCampus is a short weekly wellbeing check-in for university students, started in Leuven. It takes less than a minute, and answers stay on the phone. Not a medical service.",
  hero: {
    tags: ["Wellbeing, on-device", "Started at the KU Leuven KICK Challenge 2026"],
    title: "CalmCampus is a calm weekly check-in. Your answers stay on your phone.",
    lead: "CalmCampus is a short check-in for students, built around privacy. We are a small student team, and we are early. Choose where you would like to start.",
  },
  /** Heading of the three cards, read by screen readers only. */
  startHeading: "Where would you like to start?",
  cards: {
    universities: {
      title: "For universities",
      text: "For student services and researchers. What we are building, the research behind it, and how we would like to work with you.",
      cta: "For universities",
    },
    companies: {
      title: "For companies",
      text: "For employers who care about staff wellbeing. CalmTeams by CalmCampus is our version for people at work, a student prototype.",
      cta: "For companies",
    },
    app: {
      title: "The app",
      text: "A weekly check-in for iPhone. Coming soon, and not available yet.",
      cta: "About the app",
    },
  },
  privacy: {
    label: "Privacy",
    title: "Answers stay on the phone.",
    lead: "No accounts and no analytics. Nothing about an individual reaches a university or an employer.",
    items: [
      {
        icon: "phone",
        title: "On-device only",
        text: "Check-in answers stay on the phone. If you connect Apple Health, the app reads sleep, steps and a few other wellbeing numbers only on the phone. Screen time would stay there too: reading it is planned.",
      },
      { icon: "lock", title: "No analytics", text: "No trackers and no ad networks." },
      { icon: "check", title: "Wellbeing, not diagnosis", text: "CalmCampus does not diagnose or treat anything." },
    ],
  },
  report: {
    label: "Impact report",
    title: "Our commitments to wellbeing.",
    lead: "The principles CalmCampus is built on, what data the first version uses, and the questions that are still open. There are no results yet.",
    cta: "Read the impact report",
  },
  team: {
    label: "The team",
    title: "The people behind CalmCampus.",
    lead: "Two students who started CalmCampus at the KU Leuven KICK Challenge 2026.",
    people: [
      {
        name: "Florian Braùn",
        role: "Co-founder · Product and engineering",
        study: "Applied Computer Science (AI & Data Engineering)",
        url: "https://braunf.com",
        site: "braunf.com",
        initials: "FB",
        tone: "sage",
      },
      {
        name: "Hélène David",
        role: "Co-founder · Business",
        study: "International Business Management (Marketing)",
        url: "https://helene-david.com",
        site: "helene-david.com",
        initials: "HD",
        tone: "terra",
      },
    ],
  },
  contact: {
    label: "Get in touch",
    title: "Let us talk.",
    lead: "Whether you work at a university or a company, or just have a question, write to us. We reply to every message.",
  },
};
