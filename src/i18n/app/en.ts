// The app page (calmcampus.app/app/). Strings may hold inline HTML (<em>, <strong>, <a>).
// Links to site pages are written in English ("/report/") and get the language prefix automatically.
// Paragraphs that cite research are arrays: text pieces, and { cite, label } where cite is the
// row id in research/index.csv (the link URL comes from the index) and label is the link text.
export default {
  title: "The CalmCampus app: a private weekly check-in for students",
  description:
    "The CalmCampus iPhone app: four skippable yes or no questions once a week, and a pointer to student support. Answers stay on the phone. Not available yet.",
  ogDescription: "A weekly check-in of four skippable yes or no questions. Answers stay on your phone. Coming soon.",
  hero: {
    tags: ["The app", "Coming soon, not available yet"],
    title: "A weekly check-in that takes less than a minute.",
    lead: "The CalmCampus iPhone app asks four yes or no questions about your week, then points you to support if you want it. Every question can be skipped, and your answers stay on your phone.",
    ctaHow: "How a check-in works",
    ctaData: "Where your answers go",
    note: "Coming soon on TestFlight and the App Store. It is not available yet.",
    phone: {
      label:
        "A CalmCampus check-in screen asking: This week, has your sleep been worse than usual? With Yes, No and Skip this question options",
      step: "Question 1 of 4",
      question: "This week, has your sleep been worse than usual?",
      yes: "Yes",
      no: "No",
      skip: "Skip this question",
    },
  },
  how: {
    label: "How it works",
    title: "One check-in, step by step.",
    lead: "This is the weekly check-in, and it is small on purpose. If you connect Apple Health, the app also shows your sleep, how regular it is, your steps, the moods you log and, with an Apple Watch, a few more numbers such as resting heart rate, next to your own usual week, read only on the phone. Reading screen time is planned and isn't in the app yet.",
    phone: {
      label:
        "A CalmCampus result screen: Worth a conversation. A few things stood out. Below it, a button to see support options and the line Saved on this phone only.",
      step: "Your result",
      pill: "Worth a conversation",
      question: "A few things stood out",
      body: "This could be a good moment to talk to someone.",
      button: "See support options",
      saved: "Saved on this phone only.",
    },
    steps: [
      {
        title: "Open the app",
        text: "No sign-up and no account. If you like, turn on a reminder for Sunday evening. It is off until you switch it on.",
      },
      {
        title: "Answer four questions",
        text: "About the past week, one at a time: worse sleep than usual, trouble planning your studies, finding it hard to get started, and avoiding friends, classes or plans. Answer yes or no, skip any of them, or go back.",
      },
      {
        title: "See your result",
        text: "The app counts your yes answers and shows one of four short messages, with one next step. It is not a score, a grade or a diagnosis.",
      },
      {
        title: "See existing support, if you want to",
        text: "In the Support tab, pick your institution to see its student services: KU Leuven, KU Leuven Kulak, UGent, UAntwerpen, VUB or UHasselt. Helplines for anyone in Belgium are always there. You can open it any time, without doing a check-in first.",
      },
      {
        title: "Look back at your weeks",
        text: "My weeks shows one entry per week. If something changes, redo this week's check-in and it replaces the earlier one.",
      },
    ],
    results: {
      title: "The four results",
      head: ["Yes answers", "What the app says", "What it suggests"],
      /** data-label of the second and third column, shown on phones. */
      cellLabels: ["Message", "Suggests"],
      rows: [
        { yes: "None", message: "Steady", suggests: "If something changes, support is there whenever you want it." },
        {
          yes: "One",
          message: "Worth a pause",
          suggests: "That is common. Talking it through often makes it lighter.",
        },
        {
          yes: "Two",
          message: "Worth a conversation",
          suggests: "A good moment to talk to someone.",
        },
        {
          yes: "Three or four",
          message: "Take care",
          suggests: "A doctor or your student support can look at the whole picture with you.",
        },
      ],
      foot: "A skipped question never counts as a yes. If you skip all four, the app says that is fine and still shows the support options.",
    },
  },
  data: {
    label: "Your answers",
    title: "Your answers stay on your phone.",
    lead: "They are saved on your iPhone and nowhere else. We never receive them, and neither does a university or an employer.",
    items: [
      {
        icon: "phone",
        title: "Saved on the phone",
        text: "Each answer is stored on your iPhone. There is no CalmCampus server that could hold a copy.",
      },
      {
        icon: "lock",
        title: "No account, no tracking",
        text: "No sign-up, no analytics and no tracking. The app makes no network calls of its own.",
      },
      {
        icon: "shield",
        title: "Links only when you tap",
        text: "The app only goes outside itself when you tap a support link, a phone number or an email button. Nothing from CalmCampus is attached.",
      },
      {
        icon: "bell",
        title: "A local reminder",
        text: "The weekly reminder is scheduled on the phone. There is no push server.",
      },
      {
        icon: "trash",
        title: "Delete everything",
        text: "One button in About removes every answer and setting stored on the phone.",
      },
    ],
    note: [
      "Why this matters: many mental health apps share what people type. One study found that 33 of 36 popular apps for depression and quitting smoking sent data to third parties, often without saying so (",
      { cite: 27, label: "Huckvale et al., 2019" },
      ").",
    ],
    /** A link to the full privacy policy, under the note. */
    policy:
      'The <a href="https://docs.calmcampus.app/privacy/">privacy policy</a> has all the details, and the <a href="https://docs.calmcampus.app/data-overview.pdf">data overview</a> (PDF, English) explains what the app uses, where it comes from and why.',
  },
  limits: {
    label: "What it is and is not",
    title: "Wellness support, not treatment.",
    lead: "CalmCampus gives you a moment to pause and a pointer to people who can help. It is not a medical tool.",
    does: {
      title: "What it does",
      items: [
        "Asks four yes or no questions once a week, in less than a minute.",
        "Shows a short message based on your answers, with one next step.",
        "Lists student services and helplines you can contact.",
        "Keeps a simple list of your past weeks, on your phone, with what shaped each week if you choose to mark it.",
        "If you connect Apple Health, shows your sleep, steps and a few other numbers next to your own usual week, on your phone.",
        "Works in English, French and Dutch.",
      ],
    },
    doesNot: {
      title: "What it does not do",
      items: [
        "Diagnose, treat or give therapy. It does not replace a doctor or student services.",
        "Watch over you. Nobody sees your answers, so nobody will contact you about them.",
        "Send phone data anywhere. Apple Health data is read only on your phone, and screen time, which is planned, would stay there too.",
        "Send your answers to us, a university or an employer.",
      ],
    },
    help: {
      title: "If you need help now",
      text: "If you or someone else is in danger, call your local emergency number: 112 in Belgium. If you are struggling, we strongly suggest talking to a doctor or your student support service. We are students, not medical professionals, and CalmCampus does not diagnose or treat anything.",
    },
  },
  availability: {
    label: "Getting the app",
    title: "Not available yet.",
    when: {
      title: "When can I get it?",
      text: 'It is coming to iPhone, first on TestFlight and later on the App Store. It is not available yet, and we have no date to share. To hear when you can try it, write to <a href="mailto:contact@calmcampus.app">contact@calmcampus.app</a>.',
    },
    demo: {
      title: "Want a look in your browser?",
      text: "There is a browser demo. It is a demo in your browser, not the iPhone app, and it may differ from the app.",
      cta: "Open the browser demo",
      url: "https://uni.calmcampus.app/demo/",
    },
  },
  faq: {
    label: "Questions",
    title: "Before you try it.",
    items: [
      {
        q: "Is this a test for burnout or depression?",
        a: [
          "No. The four questions are about everyday things you can notice yourself. The result is a short message and a pointer to support, not a clinical assessment. Only a professional can tell you what is going on.",
        ],
      },
      {
        q: "Can my university or my employer see my answers?",
        a: [
          "No. Your answers are saved on your phone and are never sent anywhere, so nobody else can see them: not us, not a university, not an employer. Choosing your institution in the app only changes which student services it shows you.",
        ],
      },
      {
        q: "What about iPhone backups?",
        a: [
          "Like other apps, CalmCampus keeps its data in your iPhone's app storage. If you use iCloud Backup, Apple includes app data in that backup (",
          { cite: 37, label: "Apple Support" },
          "). That backup belongs to your Apple account, and CalmCampus never receives a copy. Deleting your data in the app removes it from the phone.",
        ],
      },
      {
        q: "Why ask about sleep?",
        a: [
          "Sleep is easy to notice and often changes when a week gets heavy. Studies link poor sleep with low mood and anxiety later on, both in university students (",
          { cite: 11, label: "Lindsay et al., 2022" },
          ") and in the general population (",
          { cite: 12, label: "Hertenstein et al., 2019" },
          "). A yes to that question is not a sign of anything on its own.",
        ],
      },
      {
        q: "Why only once a week?",
        a: [
          "Most people stop using mental health apps quickly. In one large study, the median app kept 3.3% of its users after 30 days (",
          { cite: 31, label: "Baumel et al., 2019" },
          "). We kept the check-in short and weekly so it is easy to keep doing, and there is at most one per week.",
        ],
      },
      {
        q: "What if a check-in makes me feel worse?",
        a: [
          "That can happen. In research on mood tracking with people living with depression or bipolar disorder, a small share of participants (about 4%) reported extra burden or stress (",
          { cite: 34, label: "Astill Wright et al., 2025" },
          "). You can skip any question, stop at any time and delete everything. If you feel worse, please talk to someone you trust, a doctor or your student support.",
        ],
      },
      {
        q: "Has it been shown to help?",
        a: [
          'Not yet. CalmCampus has not been tested, and we do not know whether it helps. The <a href="/report/">impact report</a> sets out the questions that are still open.',
        ],
      },
      {
        q: "I work at a company. Is the app for me?",
        a: [
          'This app is written for students. For people at work, there is CalmTeams by CalmCampus, a student prototype. See <a href="/companies/">CalmTeams by CalmCampus</a> for what we are exploring with employers.',
        ],
      },
      {
        q: "Which languages and phones?",
        a: [
          "English, French and Dutch. The app follows your phone's language, and you can change it in About. The first version is for iPhone only.",
        ],
      },
    ],
  },
  contact: {
    label: "Get in touch",
    title: "Questions about the app?",
    lead: "Write to us about the app, your privacy, or to hear when you can try it. We reply to every message. Please do not send us anything about your health: we are not a support service.",
  },
};
