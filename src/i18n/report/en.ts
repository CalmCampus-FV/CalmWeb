// The impact report (calmcampus.app/report/). Strings may hold inline HTML (<em>, <strong>, <a>).
// Links to site pages are written in English ("/report/") and get the language prefix automatically.
/** A row of the data table. ok sets the status colour: true green, false pink, "planned" grey. */
type DataRow = { signal: string; why: string; where: string; status: string; ok: boolean | "planned" };

export default {
  title: "Impact report | CalmCampus",
  description:
    "The principles CalmCampus is built on: answers stay on your phone, no accounts, no analytics, wellbeing and not diagnosis. There are no results yet.",
  ogTitle: "CalmCampus impact report",
  ogDescription:
    "The principles CalmCampus is built on, and the questions that are still open. There are no results yet.",
  hero: {
    tags: ["Impact report", "Updated December 2026"],
    title: "Our commitments to wellbeing.",
    lead: "Technology should work for the person using it, not extract from them. These are the principles CalmCampus is built on, what data the first version uses, and the questions that are still open. There are no results yet.",
  },
  principles: {
    label: "Principles",
    title: "Five things we hold to.",
    lead: "Each of these describes the first version of the app, a weekly check-in. If that changes, this page changes with it.",
    cards: [
      {
        icon: "phone",
        terra: false,
        title: "On your phone, by design",
        text: "Check-in answers are stored on the device. The app has no server to send them to.",
        bullets: ["Answers are saved on the phone", "No account, name or email is needed to use the app"],
      },
      {
        icon: "shield",
        terra: true,
        title: "No accounts, no analytics",
        text: "We do not use ad networks, trackers or analytics services.",
        bullets: ["No advertising identifiers", "No usage or crash analytics"],
      },
      {
        icon: "moon",
        terra: false,
        title: "Light, and always skippable",
        text: "The weekly check-in takes less than a minute. You can skip any question.",
        bullets: ["Four yes or no questions", "No clinical questionnaires and no scores"],
      },
      {
        icon: "users",
        terra: true,
        title: "Wellbeing, not diagnosis",
        text: "We are students, not medical professionals. CalmCampus does not diagnose or treat anything.",
        bullets: [
          "Plain, calm wording",
          "Not a medical device",
          "We strongly suggest speaking to a doctor or student support",
        ],
      },
      {
        icon: "activity",
        terra: false,
        dossier: true, // shows the link to the evidence dossier
        title: "Honest about the gaps",
        text: "We back our approach with published research and we say plainly what is not proven.",
        bullets: [
          "35 studies and reports reviewed",
          "We do not know yet whether the app helps",
          "We intend to share results openly, including unfavourable ones",
        ],
      },
    ],
  },
  data: {
    label: "Data and privacy",
    title: "What the app uses, and what it never touches.",
    lead: "Everything the app handles, or is designed to handle, is listed here, with where it lives.",
    columns: { signal: "Signal", why: "Why", where: "Where it lives", status: "Status" },
    rows: [
      {
        signal: "Check-in answers",
        why: "To show your result for the week and your past weeks",
        where: "Saved on your phone",
        status: "On your phone",
        ok: true,
      },
      {
        signal: "What shaped your week",
        why: "Optional marks such as exams or feeling ill, to explain a week next to your answers. Never part of the result",
        where: "Saved on your phone, with that week",
        status: "Optional, on your phone",
        ok: true,
      },
      {
        signal: "Name, email or account",
        why: "Not needed",
        where: "Not collected",
        status: "Never collected",
        ok: false,
      },
      {
        signal: "Apple Health: sleep, steps and more",
        why: "Shown next to your own usual week, if you connect Apple Health",
        where: "Read on your phone, never saved or sent",
        status: "Optional, on your phone",
        ok: true,
      },
      {
        signal: "Screen time",
        why: "Would add to your own answers for a general picture of your week",
        where: "Would be processed only on your phone",
        status: "Planned",
        ok: "planned",
      },
      {
        signal: "Contacts or calendar",
        why: "Not needed",
        where: "Not collected",
        status: "Never collected",
        ok: false,
      },
      {
        signal: "Advertising identifiers",
        why: "Not needed",
        where: "Not collected",
        status: "Never collected",
        ok: false,
      },
      {
        signal: "Analytics or crash telemetry",
        why: "Not needed",
        where: "Not built into the app",
        status: "Not built in",
        ok: false,
      },
    ] satisfies DataRow[] as DataRow[],
  },
  measure: {
    label: "Open questions",
    title: "Accountable to the evidence, not to engagement.",
    lead: "Our measure of success would be people who feel better supported, not people who spend more time in the app. These are questions that are still open.",
    items: [
      { title: "Engagement", text: "Do people keep the check-in going, and what makes them stop?" },
      { title: "Wellbeing", text: "What changes over a semester, compared with a comparison group?" },
      {
        title: "Reaching support",
        text: "Does the app make it easier or harder to reach support? We do not know yet.",
      },
      { title: "Safety", text: "How often does a check-in make someone feel worse, and how should we follow up?" },
    ],
    foot: "Nothing is scheduled and there are no results yet.",
  },
  contact: {
    label: "Questions",
    title: "Ask us anything about this.",
    lead: "About our principles, our data practices or how we would like to measure impact. We reply to every message.",
  },
};
