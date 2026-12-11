// The privacy policy (calmcampus.app/privacy/): the CalmCampus iPhone app, this website, docs.calmcampus.app,
// the demos (uni., biz.) and the forms (form.). Every statement here must match the code: CalmCampus-FV/CalmApp,
// CalmUni, CalmBiz, CalmForms and this repo. When one of them changes what it reads or stores, update this page
// first and change the date (hero tag and the last section).
// Strings may hold inline HTML (<a>, <strong>). Links to site pages are written in English ("/app/").
/** A block of a section: a string is a paragraph, an array of strings is a bullet list. */
type Block = string | string[];
type Section = { id: string; title: string; blocks: Block[] };

export default {
  title: "Privacy policy | CalmCampus",
  description:
    "How the CalmCampus iPhone app, calmcampus.app, the demos and the forms handle your data. Check-in answers stay on your iPhone, Apple Health is optional and read only on the phone, and there is no tracking.",
  ogTitle: "CalmCampus privacy policy",
  ogDescription:
    "Check-in answers stay on your iPhone. Apple Health is optional and read only on the phone. No accounts, analytics or tracking.",
  hero: {
    tags: ["Your data", "Last updated 11 December 2026"],
    title: "Privacy policy",
    lead: "How the CalmCampus iPhone app, our websites, our demos and our forms handle your data, in plain words.",
  },
  summary: {
    title: "In short",
    items: [
      "Your check-in answers and settings are saved only on your iPhone. We never receive them.",
      "The app has no accounts, no analytics, no tracking, no ads and no third-party code.",
      "Apple Health is optional. If you connect it, the app reads your sleep and steps on your iPhone, never writes to Health and never sends this data anywhere.",
      "You can delete everything the app stores with one button, at any time.",
      "Our websites and browser demos use no cookies, analytics or trackers. What you enter in a demo stays in your browser.",
      "Our forms are different: they send your answers to a database in the EU. Each form tells you what it stores, and for how long, before the first question.",
    ],
  },
  sections: [
    {
      id: "who",
      title: "Who is responsible",
      blocks: [
        "CalmCampus is a student project by Florian Braùn and Hélène David, in Leuven, Belgium. The app is a student prototype. Florian Braùn and Hélène David decide how your data is used: under the GDPR, they are the data controllers.",
        'For any question about your privacy, write to <a href="mailto:contact@calmcampus.app">contact@calmcampus.app</a>.',
        "This policy covers the CalmCampus iPhone app, this website (calmcampus.app), our documents (docs.calmcampus.app), our browser demos (uni.calmcampus.app and biz.calmcampus.app) and our forms (form.calmcampus.app). CalmCampus is made for students in higher education and for adults at work. It is not aimed at children.",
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
      id: "apple",
      title: "What Apple shares with us",
      blocks: [
        "Apple delivers the app, through TestFlight while it is being tested and later through the App Store. Apple handles your Apple account and your downloads under its own privacy policy, and CalmCampus does not see them. Apple does share a few things with app developers:",
        [
          "<strong>TestFlight.</strong> If we invited you by email, we see the name and email address we used. TestFlight also shows us when the app was installed, how many sessions and crashes there were, and any feedback or screenshots you choose to send from TestFlight.",
          "<strong>Crash reports and app statistics.</strong> If Share with App Developers is on in Settings, Privacy and Security, Analytics and Improvements, Apple sends us crash reports and statistics about how the app is used, in a form that Apple says does not identify you. You can switch it off there at any time.",
        ],
        "We use this only to fix problems in the app.",
      ],
    },
    {
      id: "links",
      title: "Links, phone numbers and emails",
      blocks: [
        "Support links open in your browser, phone numbers in your phone app and email addresses in your mail app, and only when you tap them. The sites and services you reach that way have their own privacy policies.",
        "Send feedback, in About, opens a draft email in your own mail app. Nothing from the app is attached, and nothing is sent until you press send.",
        "If you email us, from the app, a website or a demo, your message reaches the CalmCampus team as a normal email, with your email address and what you wrote. Our mailbox is hosted by Google. We read your message and use it only to reply to you and to improve CalmCampus. Please do not send us anything about your health: we are not a support service.",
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
      title: "This website and our documents",
      blocks: [
        "calmcampus.app and docs.calmcampus.app are static websites. They use no cookies, no analytics, no trackers and no third-party scripts or fonts.",
        'They are hosted by Vercel. Like any web host, Vercel processes standard request data, such as your IP address, your browser type and the address of the page you open, to deliver the pages and keep the service secure. We do not use this data to follow or profile visitors. See <a href="https://vercel.com/legal/privacy-notice">Vercel\'s privacy notice</a>.',
        "Links to other sites, such as LinkedIn, GitHub or the page to book a call, take you to services with their own privacy policies.",
      ],
    },
    {
      id: "demos",
      title: "Browser demos",
      blocks: [
        "uni.calmcampus.app and biz.calmcampus.app hold demos of CalmCampus that run in your browser. They are not the iPhone app.",
        [
          "What you enter in a demo, such as your answers, the language and which parts you have tried, is kept in your browser's storage on your device. It is never sent to us.",
          "The past weeks and phone data a demo shows are made-up examples.",
          "Some demos keep a copy of their own files on your device, so they still open without a connection.",
          "You can remove a demo's data with its delete button, where it has one, or by clearing your browser's data for the site.",
        ],
        "The demos use no cookies, analytics or trackers. Like this website, they are hosted by Vercel.",
      ],
    },
    {
      id: "forms",
      title: "Forms",
      blocks: [
        "We run our own forms at form.calmcampus.app, for example for surveys or to let you know when the app is ready. Unlike the app, a form has to send your answers to a server. Before the first question, every form shows a privacy notice that says whether it is anonymous or identified, what it stores and for how long. That notice adds to this policy.",
        [
          "<strong>Anonymous forms</strong> store your answers without your name, email address, IP address, device details, cookies or an account, and with no date more precise than the week. We cannot tell which answers are yours, so we cannot delete them once you have sent them. Please do not write names or details in free text that could identify you or other people.",
          "<strong>Email for updates.</strong> Some anonymous forms let you leave an email address to hear from us. It is optional and stored apart from your answers, with no link between the two.",
          "<strong>Identified forms</strong> collect only the details the form asks for, such as your name and email address, and only with your consent. They are deleted automatically at the end of the period the form states. When you send one, you get a deletion code: use it at form.calmcampus.app/f/ to delete your answers yourself at any time.",
          "<strong>While you fill in a form</strong>, your answers are kept in your browser's storage, so you can pick up where you left off. They are removed when you send. Some forms also remember on your device that you have already answered.",
        ],
        "Requests to form.calmcampus.app go through Cloudflare, which sees your IP address while delivering them. We do not store it, and our server does not log requests. The answers are stored in a Supabase database in Frankfurt, Germany. Only the CalmCampus team can sign in to read them, and the forms load nothing from third parties.",
      ],
    },
    {
      id: "providers",
      title: "Who handles data for us",
      blocks: [
        "We use a few providers to run CalmCampus. Each one handles data only to provide its service to us:",
        [
          "<strong>Google</strong> hosts our mailbox, contact@calmcampus.app.",
          "<strong>Vercel</strong> hosts calmcampus.app, docs.calmcampus.app, the demos and the form pages.",
          "<strong>Cloudflare</strong> delivers requests to form.calmcampus.app and passes form answers to the database.",
          "<strong>Supabase</strong> stores form answers, in Frankfurt, Germany.",
        ],
        "Google, Vercel and Cloudflare are based in the United States, so data they handle for us can be processed there. All three are certified under the EU-U.S. Data Privacy Framework, which the European Commission has found to protect personal data adequately. Supabase keeps our database in the EU; for any access from outside the EU, it uses the European Commission's standard contractual clauses.",
        "We do not sell your data, and we do not share it with anyone else, including universities and employers.",
      ],
    },
    {
      id: "basis",
      title: "Why we may use your data",
      blocks: [
        "The GDPR asks us to name what allows each use of your data:",
        [
          "<strong>The app.</strong> We receive nothing from the app, so we hold no app data about you. Reading Apple Health rests on the permission you give in iOS, which you can withdraw at any time.",
          "<strong>Emails you send us</strong>, and what Apple shares with us: our legitimate interest in answering you and improving CalmCampus (article 6(1)(f) of the GDPR).",
          "<strong>Delivering the websites, demos and forms</strong>: our legitimate interest in delivering the pages and keeping them secure (article 6(1)(f)).",
          "<strong>Identified forms and an email address left for updates</strong>: your consent (article 6(1)(a)). You can withdraw it at any time; this does not affect what happened before.",
        ],
        "You never have to give us any data. The app works without an account or an email address, and you can skip every check-in question. We make no automated decisions about you and do no profiling: the check-in result is worked out on your iPhone, and only you see it.",
      ],
    },
    {
      id: "retention",
      title: "How long we keep data",
      blocks: [
        [
          "<strong>App data</strong> stays on your iPhone until you delete it.",
          "<strong>Emails you send us</strong>: as long as we need to answer you, and at most 12 months after our last reply. We delete them sooner if you ask.",
          "<strong>An email address left on a form for updates</strong>: until we have sent the update you asked for, and at most 12 months after you left it.",
          "<strong>Identified form answers</strong>: for the period the form states, then they are deleted automatically.",
          "<strong>Anonymous form answers</strong>: for the period the form's notice states.",
          "<strong>Request data</strong> at Vercel and Cloudflare: for a short time, under their own policies. We do not keep a copy.",
          "<strong>What Apple shares</strong>: Apple decides how long it shows it to us. We do not keep a copy.",
        ],
      ],
    },
    {
      id: "rights",
      title: "Your rights",
      blocks: [
        "Under the GDPR, you can ask us:",
        [
          "which data we hold about you, and for a copy of it;",
          "to correct it, or to delete it;",
          "to limit how we use it, or to stop using it where we rely on our legitimate interest;",
          "to receive data you gave us with your consent in a common format, or to have it sent to someone else.",
        ],
        'Write to <a href="mailto:contact@calmcampus.app">contact@calmcampus.app</a>. We answer within one month. For the app there is nothing for us to look up: your answers are only on your iPhone, and you can delete them yourself. Anonymous form answers cannot be traced back to you, so we cannot find or delete them.',
        'If you are not happy with our answer, you can complain to the Belgian <a href="https://www.dataprotectionauthority.be/citizen">Data Protection Authority</a>, or to the authority of the EU country where you live.',
      ],
    },
    {
      id: "changes",
      title: "Changes to this policy",
      blocks: [
        "We will update this policy whenever the app, the demos or the forms change what they read or store, for example before screen time is added, and change the date at the top of this page. Last updated: 11 December 2026.",
      ],
    },
  ] satisfies Section[] as Section[],
  contact: {
    label: "Questions",
    title: "Questions about your privacy?",
    lead: "Write to us. We reply to every message.",
  },
};
