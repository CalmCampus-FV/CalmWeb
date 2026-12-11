// The privacy policy (calmcampus.app/privacy/): the CalmCampus iPhone app and this website.
// Every statement here must match the app's code (CalmCampus-FV/CalmApp) and this repo. When the app
// changes what it reads or stores, update this page first and change `updated`.
// Strings may hold inline HTML (<a>, <strong>). Links to site pages are written in English ("/app/").
/** A block of a section: a string is a paragraph, an array of strings is a bullet list. */
type Block = string | string[];
type Section = { id: string; title: string; blocks: Block[] };

export default {
  title: "Privacy policy | CalmCampus",
  description:
    "How the CalmCampus iPhone app and calmcampus.app handle your data. Check-in answers stay on your iPhone, Apple Health is optional and read only on the phone, and there is no tracking.",
  ogTitle: "CalmCampus privacy policy",
  ogDescription:
    "Check-in answers stay on your iPhone. Apple Health is optional and read only on the phone. No accounts, analytics or tracking.",
  hero: {
    tags: ["Your data", "Last updated 11 December 2026"],
    title: "Privacy policy",
    lead: "How the CalmCampus iPhone app and this website handle your data, in plain words.",
  },
  summary: {
    title: "In short",
    items: [
      "Your check-in answers and settings are saved only on your iPhone. We never receive them.",
      "The app has no accounts, no analytics, no tracking, no ads and no third-party code.",
      "Apple Health is optional. If you connect it, the app reads your sleep and steps on your iPhone, never writes to Health and never sends this data anywhere.",
      "You can delete everything the app stores with one button, at any time.",
    ],
  },
  sections: [
    {
      id: "who",
      title: "Who we are",
      blocks: [
        "CalmCampus is a student project by Florian Braùn and Hélène David, in Leuven, Belgium. The app is a student prototype.",
        'This policy covers the CalmCampus iPhone app and this website, calmcampus.app. For any question about your privacy, write to <a href="mailto:contact@calmcampus.app">contact@calmcampus.app</a>.',
      ],
    },
    {
      id: "app",
      title: "What the app stores, and where",
      blocks: [
        "The app stores two kinds of data, and only on your iPhone:",
        [
          "<strong>Your weekly check-in answers.</strong> Four yes or no questions about your week. You can skip any of them; a skipped question is saved as skipped.",
          "<strong>Your settings.</strong> The app language, the institution you picked in the Support tab, whether the reminder is on, whether you chose to connect Apple Health, and whether you have seen the welcome screen.",
        ],
        "There is no CalmCampus account and no CalmCampus server, and the app makes no network calls of its own. So we never receive your answers, and neither does a university or an employer.",
        "The app contains no analytics, advertising or tracking code and no third-party software kits. Its privacy manifest declares no tracking and no collected data, because nothing is sent off your iPhone.",
      ],
    },
    {
      id: "health",
      title: "Apple Health (optional)",
      blocks: [
        "Connecting Apple Health is up to you, and the rest of the app works the same without it. Nothing is read until you tap Connect Apple Health and allow access on the iOS permission screen.",
        "If you connect it:",
        [
          "The app reads two types of data: <strong>sleep</strong> and <strong>steps</strong>. It reads the past four weeks, to show your past 7 days next to your own usual week.",
          "It reads them only on your iPhone, when it needs to show them. CalmCampus does not save these values: it keeps them in memory to show them, and reads them again from Apple Health the next time. The only thing it saves is that you chose to connect.",
          "It never writes anything to Apple Health, and it does not ask for permission to.",
          "Your Health data is not sent anywhere, not shared with anyone and not used for advertising or marketing.",
          "It does not change your check-in result.",
        ],
        "You can change or switch off access at any time in the Health app or in Settings, Privacy and Security, Health. In the app, About also lets you hide Apple Health from the screen.",
      ],
    },
    {
      id: "screen-time",
      title: "Screen time",
      blocks: [
        "Reading screen time is planned. It is not in the current version of the app. We will update this policy before it is added.",
      ],
    },
    {
      id: "reminder",
      title: "The weekly reminder",
      blocks: [
        "The reminder is optional and off until you switch it on in About. It is a local notification, scheduled on your iPhone for Sunday at 18:00. No server is involved, and switching it off removes it.",
      ],
    },
    {
      id: "links",
      title: "Links, phone numbers and feedback",
      blocks: [
        "Support links open in your browser, phone numbers in your phone app and email addresses in your mail app, and only when you tap them. The sites and services you reach that way have their own privacy policies.",
        "Send feedback, in About, opens a draft email in your own mail app. Nothing from the app is attached, and nothing is sent until you press send.",
        "If you email us, from the app or from this website, your message reaches the CalmCampus team as a normal email, with your email address and what you wrote. Our mailbox is hosted by Google. We read your message, use it only to reply to you and to improve CalmCampus, and delete it if you ask us to. Please do not send us anything about your health: we are not a support service.",
      ],
    },
    {
      id: "delete",
      title: "Deleting your data",
      blocks: [
        "In the app, About, Delete my data removes every answer and setting stored on your iPhone and switches off the reminder. It only keeps a note that you have already seen the welcome screen, so that screen does not come back. It cannot be undone. Deleting the app removes them too.",
        "Access to Apple Health is managed by iOS: you change it in the Health app or in Settings, not in CalmCampus.",
      ],
    },
    {
      id: "backups",
      title: "Backups and iCloud",
      blocks: [
        "The app does not sync with iCloud. Like any app data, your answers and settings can be included in your iPhone's own backup, in iCloud or on a computer, if you have backups turned on. That backup belongs to you and your Apple account, and CalmCampus never receives a copy.",
      ],
    },
    {
      id: "website",
      title: "This website",
      blocks: [
        "calmcampus.app is a static website. It uses no cookies, no analytics, no trackers and no third-party scripts or fonts.",
        'It is hosted by Vercel. Like any web host, Vercel processes standard request data, such as your IP address, your browser type and the address of the page you open, to deliver the pages and keep the service secure. We do not use this data to follow or profile visitors. See <a href="https://vercel.com/legal/privacy-notice">Vercel\'s privacy notice</a>.',
        "Links to other sites, such as LinkedIn, GitHub or the page to book a call, take you to services with their own privacy policies.",
      ],
    },
    {
      id: "rights",
      title: "Your rights",
      blocks: [
        'Under the GDPR, you can ask us which data we hold about you, and ask us to correct or delete it. For the app there is nothing for us to look up: your answers are only on your iPhone, and you can delete them yourself. For emails you sent us, write to <a href="mailto:contact@calmcampus.app">contact@calmcampus.app</a>.',
        'If you are not happy with our answer, you can complain to the Belgian <a href="https://www.dataprotectionauthority.be/citizen">Data Protection Authority</a>.',
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      blocks: [
        "We will update this policy whenever the app changes what it reads or stores, for example before screen time is added, and change the date at the top of this page. Last updated: 11 December 2026.",
      ],
    },
  ] satisfies Section[] as Section[],
  contact: {
    label: "Questions",
    title: "Questions about your privacy?",
    lead: "Write to us. We reply to every message.",
  },
};
