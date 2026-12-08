// For universities (calmcampus.app/universities/). Strings may hold inline HTML (<em>, <strong>, <a>).
// Links to site pages are written in English ("/report/") and get the language prefix automatically.
// Citations: source is the row id in research/index.csv, label the visible text of the link.
export default {
  title: "CalmCampus for universities",
  description:
    "A weekly wellbeing check-in where answers stay on the student's phone: the research behind it, previews to try, and what a pilot would involve.",
  ogDescription:
    "A weekly check-in where answers stay on the phone. Previews, research, and what a pilot with student services would involve.",
  hero: {
    tags: ["For universities", "Began at the KU Leuven KICK Challenge 2026"],
    title: "A short weekly check-in that keeps students' answers private.",
    lead: "CalmCampus is a small student project: a weekly wellbeing check-in where answers stay on the student's phone. We would like to test it carefully, with student services.",
    ctaCall: "Book a 20-minute call",
    ctaPreview: "Try it in your browser",
    note: "No accounts, no analytics, nothing sent to the university.",
    phone: {
      label:
        "A CalmCampus check-in screen asking: Have you struggled to plan or organise your studies? With Yes, No and Skip this question options",
      step: "Question 2 of 4",
      question: "Have you struggled to plan or organise your studies?",
      yes: "Yes",
      no: "No",
      skip: "Skip this question",
    },
  },
  why: {
    label: "Why CalmCampus",
    title: "Many students struggle quietly.",
    lead: "Support exists, but many students who need it never reach it. Young people most often name stigma, not recognising what is going on, and wanting to cope alone as the reasons. We want to find out whether a very light, private check-in helps.",
    cite: { source: 9, label: "Gulliver et al., <em>BMC Psychiatry</em>, 2010" },
    cards: [
      {
        icon: "clock",
        terra: false,
        title: "Light enough to keep",
        text: "Four yes or no questions, once a week, in under a minute. Every question can be skipped.",
      },
      {
        icon: "users",
        terra: true,
        title: "Points to your services",
        text: "If a student wants it, the check-in points them to support your university already offers. It sits next to student services and counsellors, not in their place.",
      },
      {
        icon: "check",
        terra: false,
        title: "Wellbeing, not diagnosis",
        text: "Plain questions, not a clinical questionnaire. CalmCampus does not diagnose or treat anything, and it does not replace professional care.",
      },
    ],
  },
  privacy: {
    label: "Privacy",
    title: "Answers stay on the phone.",
    lead: "Privacy is how the app is built, not a line in a policy. What a student tells CalmCampus is for them. It never becomes something a university, or our team, can look up.",
    items: [
      {
        icon: "phone",
        title: "On-device only",
        text: "Check-in answers are stored on the student's phone. There is no CalmCampus server that could hold a copy.",
      },
      { icon: "shield", title: "No accounts", text: "No name, email or login is needed to use the app." },
      {
        icon: "lock",
        title: "No analytics",
        text: "No trackers and no ad networks. Nothing about an individual student reaches the university.",
      },
      {
        icon: "activity",
        title: "Phone data stays on the phone",
        text: "The iPhone app is designed to read health data, such as sleep and steps, and screen time, plus at most four quick questions a week. All of it would be processed only on the phone, and nothing would leave the device. Reading phone data is planned and isn't in the current version yet.",
      },
    ],
  },
  previews: {
    label: "Previews",
    title: "Try it the way a student would.",
    lead: "The previews run in your browser, with nothing to install. A walk-through takes about five minutes. Past weeks and phone data in them are made-up examples, and they may differ from the iPhone app.",
    main: {
      title: "The general preview",
      text: 'A check-in for "your university", in English or French. Start here.',
      cta: "Open the general preview",
      url: "https://uni.calmcampus.app/demo/",
    },
    institutionsTitle: "Made for one institution to review",
    institutionsNote:
      "These show how CalmCampus adapts to a university's name, language and support services. Making a preview is not a partnership: none of these institutions has agreed to anything or endorsed CalmCampus.",
    institutions: [
      {
        name: "EPFL",
        text: "The check-in in French and English, pointing to EPFL's own support services.",
        links: '<a href="https://uni.calmcampus.app/epfl/">Open the EPFL preview</a>',
        wrap: false,
      },
      {
        name: "UNIL",
        text: "A French mockup of CalmCampus inside the existing UNIL Campus app. It is not the official app.",
        links: '<a href="https://uni.calmcampus.app/unil/" hreflang="fr">Open the UNIL mockup</a>',
        wrap: false,
      },
      {
        name: "Quivr",
        text: "The check-in inside the Dashboard of the Quivr student app, in Dutch. It is not a Quivr feature.",
        links:
          '<a href="https://uni.calmcampus.app/quivr/" hreflang="nl">Open the Quivr preview in Dutch</a><a href="https://uni.calmcampus.app/quivr/?lang=en" hreflang="en">Open the Quivr preview in English</a>',
        wrap: true,
      },
    ],
  },
  research: {
    label: "Research",
    title: "Built on research. Designed to be tested.",
    lead: "Our evidence dossier reviews 35 studies and reports. The need is well documented. What is still open is whether CalmCampus itself helps anyone, and that is what we would like to test.",
    dossier: "Read the full evidence dossier (PDF)",
    dossierMeta:
      "16 pages for student services, ethics boards and researchers. Every source is linked and checked against its publisher or repository record.",
    groups: [
      {
        title: "The need, in published studies",
        items: [
          {
            stat: "1 in 3",
            word: false,
            text: "KU Leuven freshmen (n = 4,921) reported a mental health problem in the past year. These problems went with a lower academic year percentage.",
            source: 1,
            label: "Bruffaerts et al., <em>J. Affective Disorders</em>, 2018",
          },
          {
            stat: "35%",
            word: false,
            text: "of 13,984 first-year students in 8 countries, Belgium included, screened positive for a common mental disorder at some point in their life (31% in the past year).",
            source: 2,
            label: "Auerbach et al., <em>J. Abnormal Psychology</em>, 2018",
          },
          {
            stat: "23%",
            word: false,
            text: 'of 27,446 Dutch students in the 2025 national monitor were "flourishing". Five of ten mental health measures had improved since 2021.',
            source: 5,
            label: "Nuijen et al., RIVM and Trimbos, 2025",
          },
        ],
      },
      {
        title: "Why privacy and a short check-in",
        items: [
          {
            stat: "24.6%",
            word: false,
            text: "of first-years said they would definitely seek help for an emotional problem. The most common reason not to: wanting to handle it alone (56.4%).",
            source: 8,
            label: "Ebert et al., <em>Int. J. Methods in Psychiatric Research</em>, 2019",
          },
          {
            stat: "33 of 36",
            word: true,
            text: "top-ranked depression and smoking-cessation apps sent data to third parties, often without saying so. Keeping answers on the phone, with no analytics, avoids that risk.",
            source: 27,
            label: "Huckvale et al., <em>JAMA Network Open</em>, 2019",
          },
        ],
      },
      {
        title: "Where the evidence is thin",
        items: [
          {
            stat: "Small effects",
            word: true,
            text: "In 48 trials, digital self-help had small effects in students: g = 0.18 for depression and 0.20 for stress. We take that as a reason to measure carefully.",
            source: 21,
            label: "Harrer et al., <em>Int. J. Methods in Psychiatric Research</em>, 2019",
          },
          {
            stat: "0.82 to 0.57",
            word: true,
            text: "A GPS-based depression model looked accurate in 57 students (AUC 0.82) and was only slightly better than chance in a sample of 5,262 (AUC 0.57). That is why CalmCampus would not rely on phone data alone. It would combine it with the student's own answers and show that general picture back to them, without any diagnosis.",
            source: 18,
            label: "Müller et al., <em>Scientific Reports</em>, 2021",
          },
          {
            stat: "3.3%",
            word: true,
            text: "Across 93 mental health apps, a median of 3.3% of users were still active after 30 days. Keeping students engaged is our biggest challenge, and we would like to measure it.",
            source: 31,
            label: "Baumel et al., <em>J. Medical Internet Research</em>, 2019",
          },
        ],
      },
    ],
    claims: {
      title: "What we do not claim",
      items: [
        "CalmCampus is a wellness tool, not a medical device. It does not diagnose or treat, and it does not replace student services or professional care.",
        "No study has tested CalmCampus yet. The studies above tested other programmes. They support the reasoning behind the design, not the product.",
        "We do not claim the app can spot burnout or any condition. It is designed to read phone data, only on the phone, and ask a few questions, nothing more.",
        "Where digital self-help works, effects in students are small, and we do not claim more.",
      ],
    },
    plan: {
      title: "What we would like to test",
      note: "Questions only. There are no results yet, and any study would be designed with researchers and ethics advisers.",
      items: [
        "<strong>Engagement.</strong> Do students keep a weekly check-in going across a semester?",
        "<strong>Trust.</strong> Do students understand that their answers stay on the phone, and does it matter to them?",
        "<strong>Wellbeing.</strong> What changes over a semester, compared with a comparison group?",
        "<strong>Reaching support.</strong> Does the app make it easier or harder for students to reach student services? We do not know yet.",
        "<strong>Safety.</strong> How often does a check-in make someone feel worse, and how should that be handled?",
      ],
      closing: "We intend to share what we find openly, including results that do not favour us.",
    },
  },
  working: {
    label: "Working with universities",
    title: "What a pilot would involve.",
    lead: "Nothing is scheduled, and no institution has agreed to anything. CalmCampus began at the KU Leuven KICK Challenge 2026; that is where the idea started, not an endorsement by the university. If we work together, this is the order we would follow.",
    steps: [
      { title: "Try a preview", text: "About five minutes in a browser, before we talk." },
      {
        title: "A 20-minute call",
        text: "What student services already do, and where a light check-in could fit, or not.",
      },
      {
        title: "Adapt it, and check every text",
        text: "Your university's name, language (English, French or Dutch) and support services. Your team reviews every text before a student sees it.",
      },
      {
        title: "Ethics and data protection first",
        text: "We look at ethics, privacy and data protection together, and agree on the research questions, before anything involves students.",
      },
      {
        title: "Test with students",
        text: "Then we share what we find with you and openly, including results that do not favour us.",
      },
    ],
    gets: {
      title: "What your university gets, and what it does not",
      items: [
        {
          icon: "check",
          text: "A check-in under your university's name that points students to your own support services.",
        },
        { icon: "check", text: "The findings of what we test together, shared openly." },
        {
          icon: "eye",
          text: "<strong>No student answers or individual data.</strong> They stay on each phone. Nobody else has them: not the university, and not our team.",
        },
      ],
    },
  },
  contact: {
    label: "Get in touch",
    title: "A 20-minute call is enough to start.",
    lead: "Write to us and we will find a time. We reply to every message.",
    cards: [
      {
        title: "Student services",
        text: "Wellbeing officers, counsellors and deans: tell us how support works at your institution.",
      },
      {
        title: "Researchers",
        text: "Work on student wellbeing, ethics or privacy? We would value your view on our research questions.",
      },
      {
        title: "Students",
        text: "Want to try the app when it is ready, or tell us what would help? Tell us about your study life.",
      },
    ],
  },
};
