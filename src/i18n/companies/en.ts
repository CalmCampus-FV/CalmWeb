// The companies page (calmcampus.app/companies/), titled "CalmTeams by CalmCampus".
// Strings may hold inline HTML (<em>, <strong>, <a>). Links to site pages are written in English
// ("/report/") and get the language prefix automatically.
// "cite" is a source id in research/index.csv; "label" is the visible link text.
const osha = { id: 39, label: "EU-OSHA, OSH Pulse (Flash Eurobarometer), 2022" };
const who = { id: 40, label: "World Health Organization, <em>Guidelines on mental health at work</em>, 2022" };

export default {
  title: "CalmTeams by CalmCampus: a private weekly check-in for staff",
  description:
    "For HR and wellbeing leads: CalmTeams is the CalmCampus version for people at work, a student prototype. Answers stay on the phone, the employer sees nothing.",
  ogDescription:
    "Could a private weekly check-in help your staff? The research, the privacy design and how we could work with an employer. CalmTeams is a student prototype.",
  hero: {
    tag: "Student prototype, not on the App Store yet",
    title: "Could a short weekly check-in help your staff?",
    lead: "CalmCampus is a weekly wellbeing check-in that takes less than a minute, and every answer stays on the phone. We built it for students. CalmTeams by CalmCampus is our version for people at work: the same kind of check-in, with questions written for work. It is a student prototype and not on the App Store yet. We would like to talk with HR, people and wellbeing leads about whether it could fit next to the support they already offer.",
    ctaCall: "Book a 20-minute call",
    ctaPilot: "How we could work together",
    note: "No employer dashboard. You would not see anyone's answers, not even averages.",
    phone: {
      label:
        "A CalmCampus check-in screen from the student app asking: This week, has your sleep been worse than usual? With Yes, No and Skip this question options",
      step: "Question 1 of 4",
      question: "This week, has your sleep been worse than usual?",
      yes: "Yes",
      no: "No",
      skip: "Skip this question",
    },
    caption: "A question from the student app, as it is today.",
  },
  why: {
    label: "The problem",
    title: "Strain at work is common, and hard to talk about.",
    lead: "Many employers already offer support: occupational health, an assistance programme, a trusted manager. The gap is often the step before. Staff are not sure whether what they feel is worth raising, and many worry about what raising it would cost them.",
    evidence: [
      {
        stat: "27%",
        text: "of workers in the EU had stress, depression or anxiety caused or made worse by their work in the past 12 months (Belgium 30%, Netherlands 28%). 27,250 workers were interviewed in 2022.",
        cite: osha,
      },
      {
        stat: "46%",
        text: "of EU workers in the same survey said they were exposed to severe time pressure or work overload, the most common risk factor in every country.",
        cite: osha,
      },
      {
        stat: "1 in 2",
        text: "EU workers agreed that disclosing a mental health condition would harm their career (50%). Close to six in ten (58%) would still feel comfortable talking to their manager. Both are true, and both matter.",
        cite: osha,
      },
      {
        stat: "15%",
        text: "of working-age adults have a mental disorder at any point in time. Depression and anxiety cost the global economy an estimated US$1 trillion a year, mostly in lost productivity.",
        cite: who,
      },
    ],
    foot: "These figures describe the need. They say nothing about whether CalmCampus would help with it, which nobody knows yet.",
  },
  how: {
    label: "How it works",
    title: "Four questions, once a week.",
    lead: "This is what the student app does today. CalmTeams works the same way, with questions written for work.",
    steps: [
      {
        title: "A short check-in",
        text: "Four yes or no questions about the past week, such as sleep, getting started on things and avoiding people or plans. It takes less than a minute, and every question can be skipped.",
      },
      {
        title: "One next step",
        text: "The app shows what the person answered yes to and, if they want, points to support that already exists. It is not a score and not a diagnosis.",
      },
      {
        title: "Their weeks, on their phone",
        text: "Past weeks stay on the phone for the person to look back on. They can delete everything at any time. A weekly reminder is optional and off by default.",
      },
    ],
    panel: {
      title: "What CalmTeams changes",
      items: [
        "<strong>Questions for work.</strong> The student app's questions mention studies and classes. CalmTeams asks about work and colleagues instead. If we worked with you, your team would check every text before any staff member sees it.",
        "<strong>Your support, not ours.</strong> The student app points to university support services. In CalmTeams, a company code adds the support a company already offers, such as occupational health or an assistance programme, next to the national helplines. Without a code, it shows the national helplines.",
        "<strong>Same privacy.</strong> The privacy design below would not change for an employer.",
      ],
    },
    foot: "CalmTeams is for iPhone, in English, French and Dutch. It is not on the App Store yet. The browser demo shows employers how a check-in for staff could look, and it may differ from the app.",
    demo: "Try the staff check-in demo in your browser",
    demoUrl: "https://biz.calmcampus.app/demo/",
  },
  privacy: {
    label: "Privacy",
    title: "You would not see anyone's answers.",
    lead: "This is not a policy promise on top of a data platform. The app has nowhere to send answers to. That is the point: a check-in only helps if people answer honestly, and people answer honestly when nobody is watching.",
    items: [
      {
        icon: "phone",
        title: "On the phone only",
        text: "Answers are stored on the person's phone. The app makes no network calls of its own, and there is no server holding answers.",
      },
      {
        icon: "eye-off",
        title: "No employer dashboard",
        text: "No individual results, no team averages, no usage reports. Nothing about anyone reaches the employer or us.",
      },
      {
        icon: "lock",
        title: "No accounts, no analytics",
        text: "No name, work email or login. No trackers and no ad networks.",
      },
      {
        icon: "trash",
        title: "Deleted when they choose",
        text: "One button removes every answer and setting from the phone, at any time.",
      },
    ],
    backup: {
      text: "One honest caveat: if someone backs up their iPhone, Apple includes app data in that backup. CalmCampus never receives a copy.",
      cite: { id: 37, label: "Apple Support" },
    },
    foot: "The trade-off is real: you could not measure use or results from the app itself. If we worked together, we would learn in other ways, described below.",
    /** Links under the section to the CalmTeams privacy policy and data overview (addresses in src/lib/links.ts). */
    docs: { policy: "Read the CalmTeams privacy policy", overview: "Read the CalmTeams data overview (PDF, English)" },
  },
  demos: {
    label: "Demos",
    title: "See how it could look.",
    lead: "Start with the general demo. Each of the others shows how the check-in could look for one organisation: its name, its language and the support people can already turn to. They run in your browser, with nothing to install, and take a few minutes.",
    note: "Making a demo is not a partnership: none of these organisations has agreed to anything, uses CalmCampus or has endorsed it. Answers given in a demo stay in your browser.",
    items: [
      {
        name: "General demo",
        text: "A weekly check-in for staff that shows how CalmTeams by CalmCampus could look for any employer. In Dutch, French and English.",
        link: '<a href="https://biz.calmcampus.app/demo/">Open the demo</a>',
      },
      {
        name: "BubblyDoo",
        text: "A weekly check-in as it could look for BubblyDoo's team, pointing to support at work and outside it. In English and Dutch.",
        link: '<a href="https://biz.calmcampus.app/bubblydoo/">Open the BubblyDoo demo</a>',
      },
      {
        name: "Liantis",
        text: "A weekly check-in for small teams, pointing to the GP and the company's external prevention service. In Dutch.",
        link: '<a href="https://biz.calmcampus.app/for/liantis/" hreflang="nl">Open the Liantis demo</a>',
      },
      {
        name: "Securex",
        text: "An extra wellbeing option that a prevention adviser or HR team could offer client companies. In Dutch, French and English.",
        link: '<a href="https://biz.calmcampus.app/for/securex/">Open the Securex demo</a>',
      },
      {
        name: "Xerius",
        text: "A check-in for self-employed people and freelancers, who have no employer or HR team, that Xerius could offer its members. In Dutch, French and English.",
        link: '<a href="https://biz.calmcampus.app/for/xerius/">Open the Xerius demo</a>',
      },
    ],
  },
  research: {
    label: "Research",
    title: "Built on research. Honest about the gaps.",
    lead: "Digital wellbeing programmes can help people at work a little. Most apps lose their users quickly, and many share data they should not. CalmCampus is designed around those findings, but it has not been tested itself.",
    work: {
      title: "What digital support at work can do",
      evidence: [
        {
          stat: "g = 0.37",
          text: "Across 21 trials, online psychological programmes delivered at work improved wellbeing (g = 0.37) and work effectiveness (g = 0.25). These were full psychological programmes. CalmCampus is far lighter, so these results do not carry over to it.",
          cite: { id: 38, label: "Carolan et al., <em>J. Medical Internet Research</em>, 2017" },
        },
        {
          stat: "Small effects",
          text: "In 176 trials, mental health apps had small effects on depression (g = 0.28) and anxiety (g = 0.26). We take that as a reason to promise little and measure carefully.",
          cite: { id: 22, label: "Linardon et al., <em>World Psychiatry</em>, 2024" },
        },
      ],
    },
    design: {
      title: "Why the design is small and private",
      evidence: [
        {
          stat: "33 of 36",
          text: "top-ranked depression and smoking-cessation apps sent data to third parties, often without saying so. An app with nowhere to send data avoids this risk.",
          cite: { id: 27, label: "Huckvale et al., <em>JAMA Network Open</em>, 2019" },
        },
        {
          stat: "3.3%",
          text: "Across 93 mental health apps, a median of 3.3% of users were still active after 30 days. That is why the check-in is weekly and takes less than a minute, and why keeping people engaged is the first thing we would want to measure.",
          cite: { id: 31, label: "Baumel et al., <em>J. Medical Internet Research</em>, 2019" },
        },
        {
          stat: "Working conditions",
          text: "WHO recommends that employers act on working conditions directly, through organisational changes and training for managers and workers. An app does not replace any of that.",
          cite: who,
        },
      ],
    },
    claims: {
      title: "What we do not claim",
      items: [
        "CalmCampus is a wellness tool, not a medical device. It does not diagnose or treat anything.",
        "CalmTeams is a student prototype for people at work, and no company uses CalmCampus or CalmTeams. No study has tested either app yet.",
        "We do not claim it reduces absence, stress or burnout, or that it can spot any of them. It is designed to read phone data, only on the phone, so the employer would never see it, and ask a few questions, nothing more.",
        "It does not replace occupational health, an assistance programme, a doctor or better working conditions.",
      ],
    },
    plan: {
      title: "Open questions",
      note: "Questions only. There are no results yet and nothing is scheduled.",
      items: [
        "<strong>Fit.</strong> Do staff want a weekly check-in at all, and from their employer?",
        "<strong>Trust.</strong> Do staff believe the employer cannot see their answers, and does it change how they answer?",
        "<strong>Engagement.</strong> Do people keep it going for more than a few weeks?",
        "<strong>Reaching support.</strong> Does it make your existing support easier or harder to reach? We do not know yet.",
        "<strong>Safety.</strong> How often does a check-in make someone feel worse, and how should that be handled?",
      ],
      foot: "We intend to share what we find openly, including results that do not favour us.",
    },
  },
  pilot: {
    label: "Working with companies",
    title: "How we could work together.",
    lead: "This is a proposal to shape together, not a package. Nothing is scheduled, no test is planned and no company has agreed to anything. If a company wanted to try it, this is the order we would follow.",
    steps: [
      {
        title: "A 20-minute call",
        text: "You tell us what you already offer staff and where the gaps are. We tell you honestly what exists and what does not. Either side can stop there.",
      },
      {
        title: "Shape it together",
        text: "Agree on one team or site, a time frame, and which of your support services the app should point to. Bring in your data protection officer and your employee representatives early.",
      },
      {
        title: "Adapt the wording, and check every text",
        text: "We rewrite the questions for work, and your team checks every text before any staff member sees it.",
      },
      {
        title: "Voluntary use",
        text: "Staff who want to try it install it on their own phone. Nobody is asked whether they did, or how it went.",
      },
      {
        title: "Learn without seeing answers",
        text: "At the end, an optional questionnaire, separate from the app, asks staff what they thought. We share what we learn with you, including what did not work.",
      },
    ],
    get: {
      title: "What you would get",
      items: [
        "A check-in that points staff to the support you already offer.",
        "Honest feedback from the staff who chose to answer the questionnaire.",
        "A say in how CalmTeams develops for your staff.",
      ],
    },
    notGet: {
      title: "What you would not get",
      items: [
        "Any answers, scores or usage data about individuals or teams.",
        "A promise of lower absence or better results. We cannot back that up.",
      ],
    },
    foot: "Practical limits today: the app runs on iPhone only and is not on the App Store yet. We are students, so if we worked with a company, it would be small and at a pace we can keep up with.",
  },
  contact: {
    label: "Get in touch",
    title: "A 20-minute call is enough to start.",
    book: "Book a 20-minute call",
    lead: "If you look after staff wellbeing, book a time that suits you, or write to us. We reply to every message.",
    cards: [
      {
        title: "HR and people leads",
        text: "Wondering whether a private check-in would fit next to what you already offer? A short call is a good first step.",
      },
      {
        title: "Wellbeing and occupational health",
        text: "Tell us what staff ask you for and where they get stuck. It would shape the questions and where the app points.",
      },
      {
        title: "Privacy and employee representatives",
        text: "Want to look at the privacy design before anything else? Ask us anything. The app's code is public.",
        link: { href: "https://github.com/CalmCampus-FV/CalmCampus", label: "Read the app's code on GitHub" },
      },
    ],
  },
};
