// All image / asset references have been moved to themeAssets.js.
// This file contains only text-based site content.

export const SITE_CONTENT = {
  portfolio: {
    sectionNum: '02',
    displayLine1: 'WRK.',
    displayLine2: "24'",
    heading: 'Digital marketing work from Dubai and the UAE',
    description: 'The work, with the numbers still in it.',
    pageIndex: '01',
    pageLabel: 'Work',
    statementBold: 'Campaigns, content and websites we have built for brands across the UAE.',
    statementFade: 'Each project shows what we did and the numbers it brought back.',
    cta: 'View All Work',
  },

  about: {
    sectionNum: '01',
    heading: 'A digital marketing agency in Dubai that starts with the number.',
    logosLabel: 'Brands we’ve worked with across the UAE and beyond.',
    rows: [
      {
        id: 'strategy',
        tag: 'Strategy',
        text: 'Diagnosis before prescription. We review your spend, offer and tracking first, so nothing is recommended until we know where the money goes and why.',
      },
      {
        id: 'execution',
        tag: '+Execution',
        text: 'SEO, paid media, social, content and your website, all running together and pointed at the same outcome.',
      },
      {
        id: 'results',
        tag: '=Results',
        stats: [
          { label: 'Brands scaled', value: '100+' },
          { label: 'Campaign success rate', value: '98%' },
        ],
      },
    ],
    cta: 'Explore our work',
    // clients array is sourced from SITE_ASSETS.clients
  },

  hero: {
    eyebrow: 'Digital Marketing Agency in Dubai',
    headline: 'We Help Dubai Brands Scale',
    subheadline:
      'A performance marketing agency in Dubai with an offline advantage built in. Measured on what comes back.',
    cta: 'Get a growth plan',
    tags: [
      'Content Creation',
      'Performance Marketing',
      'Social Media',
      'SEO',
      'Website Development',
      'Programmatic Ads',
    ],
    description:
      'Our digital marketing agency specializes in creating targeted and effective social, google & programmatic advertising as well as social media strategy & content creation to help our clients reach their maximum online potential.',
  },

  mission: {
    heading: 'Our Mission',
    body: 'Our ultimate mission and drive, is to compose and conduct groundbreaking digital marketing strategies in order to break through your limitations as a company and boost your potential, minimize your risk of failing and in the end increase your turn over.',
  },

  vision: {
    heading: 'Our Vision',
    body: 'Media247 Digital will be a leading force in marketing for all businesses. Our marketing expertise makes us a trusted resource for digital, brand, media, direct marketing, strategy and event marketing, among clients looking to expand and evolve their marketing.',
  },

  process: {
    heading: 'Every Smart Step',
    body: 'Our process begins with a deep dive into client goals during the onboarding phase. We then craft a tailored strategy, develop culturally resonant creatives, and execute campaigns across chosen platforms. Throughout, we closely monitor performance, making real-time adjustments to optimize results. Finally, we analyze the outcomes, providing insights and recommendations for future campaigns.',
  },

  // Parked: services are no longer the main product. Content is kept for later reuse.
  services: {
    sectionNum: '03',
    introBold: 'Digital marketing services in Dubai:',
    introFade: 'the full stack, from the first plan to the media that pays for itself.',
    heroLine1: 'Digital Marketing',
    heroLine2: 'Services in Dubai',
    heroCaption:
      '06 services, one target number. The entire journey, from the first plan to the media that pays for itself, broke down step by step.',
    pageIntroBold: 'Choose the services you need or let us manage your entire marketing strategy.',
    pageIntroFade: 'Every effort is aligned with your business objectives.',
    list: [
      {
        id: 'content-creation',
        index: '01',
        title: 'Content Creation',
        titleNote: 'Agency in Dubai',
        subtitle: 'Creative strategy',
        summary:
          'Content with a reason to exist. Built around what your audience is doing now and tied to a conversion.',
        description:
          'As a content creation agency in Dubai, we make content that has a reason to exist beyond filling a calendar. We build it around what your audience is doing now, not what the algorithm rewarded last month. If it won’t connect to a conversion, we tell you before we make it.',
        scope: [
          'Content strategy and creative direction',
          'Video, photo and short-form production',
          'Copy for ads, social, web and email',
        ],
      },
      {
        id: 'performance-marketing',
        index: '02',
        title: 'Performance Marketing',
        subtitle: 'Paid media & ROI',
        summary: 'Media bought against a number: your cost per click.',
        description:
          'We buy media with a number in mind: your cost per lead, your ROAS, your payback period. Every campaign launches with a ceiling and a kill date, across Google, Meta and the channels your buyers use. We don’t wait for the budget to run out before making a call.',
        scope: [
          'Campaign structure, creative and audience setup',
          'Landing paths and WhatsApp routes',
          'Weekly cost-and-return reporting',
        ],
      },
      {
        id: 'social-media-management',
        index: '03',
        title: 'Social Media Management',
        titleNote: 'Services',
        subtitle: 'Community & growth',
        summary:
          'Social media management that works alongside your paid activity and always points at something commercial.',
        description:
          'Our social media management services are consistent, considered and always pointed at something commercial. We manage your presence so it works alongside your paid activity, not independently of it. That is how a social media management agency should be judged: on enquiries and sales, not just followers.',
        scope: [
          'Content calendar and publishing',
          'Community management',
          'Paid social that extends your best posts',
          'Monthly report tied to leads and sales',
        ],
      },
      {
        id: 'seo',
        index: '04',
        title: 'SEO',
        titleNote: 'Services in Dubai and the UAE',
        subtitle: 'Organic visibility',
        summary:
          'SEO services for the UAE that build traffic that compounds: technical foundations, content that earns authority, and the search terms buyers use when they’re ready to act.',
        description:
          'The kind of traffic that compounds. As an SEO company in Dubai, we work on what actually moves rankings: technical foundations, content that earns authority, and the search terms your buyers use when they’re ready to act. The aim is simple: increase your web rankings in Dubai and turn them into enquiries.',
        note: 'Looking for SEO services near you? We are based in Dubai and work with businesses across the UAE.',
        scope: [
          'Technical SEO audit and fixes',
          'Keyword and content plan in Arabic and English',
          'On-page work, link building and local SEO',
          'Rankings, traffic and lead reporting',
        ],
      },
      {
        id: 'website-development',
        index: '05',
        title: 'Website Development',
        pageTitle: 'Website Design',
        titleNote: 'and Development',
        subtitle: 'Digital presence',
        summary:
          'Websites built to convert. Every page has a job, and we measure whether it’s doing it.',
        description:
          'Our website design and development services in Dubai are built to convert, not just to look good at the pitch. Every page we build has a job, and we measure whether it’s doing it. Structure, speed and search-readiness come standard.',
        note: 'Proof: Orange Advertising website.',
        scope: [
          'UX and design focused on the enquiry',
          'Fast, mobile-first development',
          'SEO-ready structure, tracking and analytics',
        ],
      },
      {
        id: 'programmatic-ads',
        index: '06',
        title: 'Programmatic Ads',
        subtitle: 'Audience targeting',
        summary:
          'Your audience, found across the internet in real time, based on what they do. The cost is stated up front.',
        description:
          'Programmatic advertising finds your audience across the internet in real time, based on what they actually do, not just what they search. We target the right attention at the right moment, and we’re specific about what that costs.',
        scope: [
          'Audience and placement strategy',
          'Display and video buying',
          'Real-time optimisation and reporting',
        ],
      },
      // {
      //   id: 'google-ads',
      //   index: '07',
      //   title: 'Google Ads',
      //   subtitle: 'Search & Display',
      //   description:
      //     'High-intent search, handled properly. We go after the terms that signal a buyer, and we manage bids, copy, and landing pages as one system — not three separate jobs.',
      // },
    ],
    faq: [
      {
        id: 'seo-standard',
        question: 'What should the best SEO services in Dubai include?',
        answer:
          'A clear audit, a prioritised plan, and monthly progress you can verify. No guaranteed-ranking promises. That is the standard we hold ourselves to.',
      },
      {
        id: 'social-company',
        question: 'What should I look for in a social media marketing company in Dubai?',
        answer:
          'Whether the content connects to paid activity and to a commercial goal. Ask what they measure. We measure enquiries and sales.',
      },
      {
        id: 'single',
        question: 'Can you take one project, not a retainer?',
        answer:
          'Yes. A site, a launch flight, an SEO audit or a single content run. The same rule holds: the target is agreed before the work starts.',
      },
      {
        id: 'channels',
        question: 'Which channels do you actually run?',
        answer:
          'Content, paid social, Google, programmatic, SEO, and the site the traffic lands on. A channel that does not connect to the target does not get added.',
      },
    ],
  },

  stats: {
    sectionNum: '04',
    label: 'Stats',
    items: [
      {
        stat: '40%',
        title: 'Lower cost per lead',
        description:
          'Up to 40% lower cost per lead when buyers can reach us on WhatsApp instead of filling in a form.',
      },
      {
        stat: '60–90',
        unit: 'days',
        title: 'to a real number',
        description:
          '60–90 days is how long we need to show you a real number, or tell you to walk.',
      },
      {
        stat: '3×',
        title: 'more engagement',
        description:
          '3× the engagement when content runs in Arabic and English instead of one language.',
      },
      {
        stat: '1,500+',
        title: 'digital marketing agencies in Dubai',
        description:
          '1,500+ digital marketing companies in Dubai. We’re not trying to look like the other 1,499.',
      },
    ],
  },

  contactPage: {
    title: 'Get in Touch',
    intro: 'Tell us the job. We reply from info@media247.digital.',
    submit: 'Submit',
    email: 'info@media247.digital',
    categoryPlaceholder: 'Select',
    emailPlaceholder: 'name@company.com',
    messagePlaceholder: 'The offer, the channel, and when you need a number.',
    lead: "Let's Grow Your Brand Together",
    paragraphs: [
      "Looking for a digital marketing agency that focuses on real business results? Whether you need SEO, social media management, website development, creative content, or complete digital marketing support, we're here to help.",
      "Tell us about your goals, and let's build a strategy that moves your business forward.",
    ],
    formTitle: "Let's Talk About Your Project",
    formText:
      'Have a project in mind? Share a few details, and our team will get back to you to discuss the right solutions for your business.',
    pageSubmit: "Let's Start a Conversation",
    asideTitle: 'More Than Just a Marketing Agency',
    asideBody:
      'At Media247 Digital, we bring digital marketing, creative, and offline media together to help brands build visibility, connect with their audience, and generate measurable results. From individual services to end-to-end marketing solutions, we make every channel work towards your business goals.',
    location: 'Dubai, UAE',
  },

  projectCard: {
    kicker: 'Start a project',
    title: 'info@media247.digital',
    role: 'New business',
    path: '/contact',
  },

  footer: {
    tagline: "Let's figure out what's working for your brand.",
    place: 'Media247 Digital, a digital marketing agency in Dubai, UAE.',
    email: 'info@media247.digital',
    cta: 'Contact Now',
    ctaPath: '/contact',
    wordmarkA: 'MEDIA247',
    wordmarkB: 'DIGITAL',
  },

  cta: {
    headingLeft: 'Scale Your',
    headingRight: 'Brand.',
    tagline: "Let's build your digital marketing strategy together.",
    cta: 'Get in touch',
    ctaPath: '/contact',
  },

  homeFaq: [
    {
      id: 'dubai-agency',
      question: 'Are you a digital marketing agency in Dubai?',
      answer:
        'Yes. We are based in Dubai and work with brands across the UAE and beyond.',
    },
    {
      id: 'choose',
      question: 'How do I choose the best digital marketing agency in Dubai?',
      answer:
        'Ask three things: what is the target, how long until we see a number, and what happens when it is missed. If an agency cannot answer all three, keep looking. We agree all three before work starts.',
    },
    {
      id: 'top-ten',
      question: 'Are you one of the top 10 digital marketing agencies in Dubai?',
        answer:
          'Lists of the top digital marketing agencies in Dubai vary with whoever compiles them. We would rather you judge us on the numbers. See our work, and ask for references.',
    },
  ],

  aboutPage: {
    hero: {
      headline: 'We Are Here',
      kicker: 'Digital Marketing Agency:',
      label: '(The Agency)',
      captionLine1:
        'A digital marketing agency in Dubai. Media, creative, and the number behind them.',
      captionLine2: 'Measured on what comes back.',
    },

    process: {
      sectionNum: '01',
      label: 'Process',
      statement:
        'A Dubai digital marketing agency with an offline advantage, and no patience for a campaign that cannot defend its numbers.',
      note: 'Our offline advantage comes from understanding how people interact with brands beyond the digital space. By combining out-of-home advertising, on-ground campaigns, and local market insights with digital marketing, we create more connected strategies that reach the right audience, build brand awareness, and drive measurable results.',
      closing:
        "Let's figure out the right strategy for your brand. Tell your aim you want to achieve, and we'll make a strategy that delivers best results.",
      scopeLabel: 'In scope',
      steps: [
        {
          id: 'diagnose',
          index: '001',
          title: 'Diagnose',
          text: 'Nothing is recommended until we know what a lead is worth and where your current spend actually goes.',
          scope: [
            'Account and spend review',
            'Offer, audience and tracking check',
            'A target agreed before launch',
          ],
        },
        {
          id: 'build',
          index: '002',
          title: 'Build',
          text: 'We bring media, creative, and SEO together with a seamless user journey, leading feasible users to the exact landing page or WhatsApp conversation based on the preferences.',
          scope: [
            'Campaign structure and creative',
            'Landing path, in one language or two',
            'Tracking that matches the report',
          ],
        },
        {
          id: 'adjust',
          index: '003',
          title: 'Adjust',
          text: 'We track performance in real time, switch budgets towards what works, pause underperforming activities, and use outcomes for future campaigns.',
          scope: [
            'Weekly read of cost and return',
            'Changes while the flight is running',
            'A close report with the next move',
          ],
        },
      ],
    },

    figures: {
      sectionNum: '02',
      label: 'Record',
      items: [
        {
          id: 'brands',
          stat: '100+',
          title: 'Brands scaled',
          text: 'Accounts taken from a brief to a number we can put in front of you.',
        },
        {
          id: 'success',
          stat: '98%',
          title: 'Hit the agreed target',
          text: 'Campaigns that reached the figure set before the first dirham was spent.',
        },
        {
          id: 'cpl',
          stat: '40%',
          title: 'Lower cost per lead',
          text: 'Up to 40% lower when the path goes to WhatsApp instead of a form.',
        },
        {
          id: 'engagement',
          stat: '3×',
          title: 'Engagement, two languages',
          text: 'What bilingual content has returned against a single-language cut.',
        },
      ],
    },

    team: {
      sectionNum: '02',
      label: 'The team',
      heading: 'Our team behind the digital marketing services',
      members: [
        { id: 'ahmed', name: 'Ahmed Zaher', role: 'Head of Digital', line: 'Leads digital strategy and marketing performance.' },
        { id: 'sanal', name: 'Sanal Nambiar', role: 'Digital Operations Manager', line: 'Oversees digital workflows and campaign operations.' },
        { id: 'reynold', name: 'Reynold Francis', role: 'Sales Manager', line: 'Builds client relationships and drives business growth.' },
        { id: 'sadik', name: 'Sadik Shaik', role: 'Performance Marketing', line: 'Runs paid media against cost-per-lead and payback targets.' },
        { id: 'mizna', name: 'Mizna Ansudeen T.', role: 'Social Media Manager', line: 'Runs community and content calendars tied to paid activity.' },
        { id: 'sinan', name: 'Mohamed Sinan', role: 'Web Developer', line: 'Builds sites that convert and load fast.' },
        { id: 'sierra', name: 'Sierra Raj', role: 'Graphic Designer', line: 'Designs creative that carries the campaign.' },
        { id: 'john', name: 'John Kenneth dela Cruz', role: 'Videographer', line: 'Creates engaging videos for brands and campaigns.' },
        { id: 'yupar', name: 'Yupar Yone Oo', role: 'Social Media Account Manager', line: 'Manages social media accounts and client campaigns.' },
        // { id: 'ayoshi', name: 'Ayoshi Biswas', role: 'SEO Specialist', line: 'Drives organic growth through SEO and AI search optimization.' },
      ],
    },

    work: {
      sectionNum: '03',
      label: 'Selected work',
    },

    faq: {
      sectionNum: '04',
      label: 'Questions',
      showreel: 'Play showreel',
      items: [
        {
          id: 'timing',
          question: 'How soon is there a number we can use?',
          answer:
            'We ask for 60 to 90 days. Inside that window you get a figure you can act on, or a direct recommendation to stop. Paid media and social show signals first. SEO builds over a longer stretch, and we say so up front.',
        },
        {
          id: 'inhouse',
          question: 'What if a marketer already sits in-house?',
          answer:
            'We can work beside that person. Media, tracking and the report can sit with us, without replacing a team that already covers part of the job. Some clients use us as an outside digital marketing consultant in Dubai for strategy and audits.',
        },
        {
          id: 'single',
          question: 'Can you take one project, not a retainer?',
          answer:
            'Yes. A site, a launch flight, an SEO audit or a single content run. The same rule holds: the target is agreed before the work starts.',
        },
        {
          id: 'channels',
          question: 'Which channels do you actually run?',
          answer:
            'Content, paid social, Google, programmatic, SEO, and the site the traffic lands on. A channel that does not connect to the target does not get added.',
        },
        {
          id: 'miss',
          question: 'What happens when a campaign is missing?',
          answer:
            'We change it while it is live, or we stop it. The budget is not left to run out so the miss can be explained afterwards.',
        },
      ],
      aboutExtra: [
        {
          id: 'based',
          question: 'Where are you based, and who do you work with?',
          answer:
            'We are based in Dubai, UAE and work with brands across the UAE and beyond, in person and remotely.',
        },
      ],
    },
  },
};
