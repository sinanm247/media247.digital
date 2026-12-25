import salesOverview from '../assets/Solutions/01-grow-online-sales/overview.webp';
import salesDetail from '../assets/Solutions/01-grow-online-sales/detail.webp';
import leadsOverview from '../assets/Solutions/02-generate-qualified-leads/overview.webp';
import leadsDetail from '../assets/Solutions/02-generate-qualified-leads/detail.webp';
import engagementOverview from '../assets/Solutions/03-drive-engagement/overview.webp';
import engagementDetail from '../assets/Solutions/03-drive-engagement/detail.webp';
import trafficOverview from '../assets/Solutions/04-send-more-traffic/overview.webp';
import trafficDetail from '../assets/Solutions/04-send-more-traffic/detail.webp';
import awarenessOverview from '../assets/Solutions/05-build-awareness/overview.webp';
import awarenessDetail from '../assets/Solutions/05-build-awareness/detail.webp';
import launchOverview from '../assets/Solutions/06-launch-a-project-or-brand/overview.webp';
import launchDetail from '../assets/Solutions/06-launch-a-project-or-brand/detail.webp';
import programmaticOverview from '../assets/Solutions/07-premium-media-programmatic/overview.webp';
import programmaticDetail from '../assets/Solutions/07-premium-media-programmatic/detail.webp';

// Final solutions content from the brief.
// Service content stays in siteContent.js and is parked, not deleted.

export const SOLUTIONS_PAGE = {
  sectionNum: '03',
  introBold: 'Pick the goal that matches the job.',
  introFade: 'Each card opens a sample plan and the metrics we will track. Targets are set with you before work starts.',
  heroLine1: 'Solutions',
  heroLine2: 'for the job you need done',
  heroCaption:
    'Seven goals. Open one to see a sample plan, then we build a custom plan with you.',
  pageIntroBold: 'Choose the goal, then we build the plan around it.',
  pageIntroFade: 'The detail comes after we talk.',
  pickerLabel: 'Pick a goal',
  pickerPlaceholder: 'Select a goal',
  planLabel: 'Sample plan',
  metricsLabel: 'Metrics we track',
  metricsNote:
    'These are the measures we watch. The target is agreed with you before the work starts.',
  viewSolution: 'View this solution',
  secondaryCta: 'See our work',
  exploreAll: 'Explore All Solutions',
  formTitle: 'Tell us the goal',
  formText:
    'Share a few details. The team will come back with a custom plan for this solution.',
};

export const SOLUTIONS = [
  {
    id: 'grow-online-sales',
    slug: 'grow-online-sales',
    index: '01',
    title: 'Grow Online Sales',
    navTitle: 'Grow Online Sales',
    navDescription:
      'Performance marketing campaigns that turn store visitors into repeat buyers, with every sale tracked.',
    icon: 'sales',
    cardImage: salesOverview,
    detailImage: salesDetail,
    headline: 'Grow Online Sales with Performance Marketing',
    description:
      'As a performance marketing agency in the UAE, we track every sale on your store before ads go live, so you know which campaigns bring in revenue.',
    ctaLabel: 'Get my sales plan',
    seoTitle: 'Performance Marketing Agency UAE for Online Sales | Media247',
    seoDescription:
      'Grow online sales with performance marketing campaigns from Media247 Digital. Conversion tracking, retargeting and monthly ROAS reports for UAE brands.',
    highlights: [
      {
        title: 'Conversion tracking that shows where each sale came from',
        body: 'We set up and test conversion tracking across your store, ad accounts and analytics before launch. Every order links back to the ad that brought the buyer in.',
      },
      {
        title: 'Retargeting ads that finish the job',
        body: "Every month you get revenue, ROAS, cost per purchase and repeat orders in one report. If a campaign isn't paying for itself, we'll tell you and change it.",
      },
      {
        title: 'ROAS reports your finance team will actually read',
        body: "Every month you get revenue, ROAS, cost per purchase and repeat orders in one report. If a campaign isn't paying for itself, we'll tell you and change it.",
      },
    ],
    samplePlan: [
      'Review the offer, checkout path and current tracking',
      'Build campaigns for people likely to buy more than once',
      'Send them to the site, store or app',
      'Move spend toward the ads that bring repeat orders',
    ],
    metrics: [
      'Purchases',
      'Cost per purchase',
      'Share of returning customers',
      'Revenue from repeat buyers',
    ],
  },
  {
    id: 'generate-qualified-leads',
    slug: 'generate-qualified-leads',
    index: '02',
    title: 'Generate Qualified Leads',
    navTitle: 'Generate Qualified Leads',
    navDescription:
      'Lead generation campaigns that bring prospects who fit your business to your sales team.',
    icon: 'leads',
    cardImage: leadsOverview,
    detailImage: leadsDetail,
    headline: 'Generate Qualified Leads with Performance Marketing',
    description:
      'We run lead generation campaigns for real estate, education, healthcare and B2B companies across the UAE, each planned around how your industry sells.',
    ctaLabel: 'Get my lead plan',
    seoTitle: 'Lead Generation Agency UAE | Media247 Digital',
    seoDescription:
      'Media247 Digital is a performance marketing agency in the UAE running lead generation campaigns that bring qualified leads to your sales team.',
    highlights: [
      {
        title: 'Leads worth picking up the phone for',
        body: "We agree with you on what a good lead looks like before launch, then build the ads and forms around that profile. Anyone who doesn't fit gets filtered out early.",
      },
      {
        title: 'Lead generation campaigns aimed at the right people',
        body: 'A property buyer and a B2B client take different paths to a decision. We plan the ads, forms and follow-up around the questions your buyers ask before speaking to sales.',
      },
      {
        title: 'A weekly check on lead quality',
        body: 'Your sales team tells us which leads became meetings. We use that feedback to move budget and refine targeting, and your monthly report shows the cost per qualified lead.',
      },
    ],
    samplePlan: [
      'Agree what a qualified lead looks like for this offer',
      'Build campaigns aimed at people who match that brief',
      'Send them to a form, WhatsApp or a sales call',
      'Check which sources produce leads the team can close',
    ],
    metrics: [
      'Qualified leads',
      'Cost per qualified lead',
      'Share of leads the sales team accepts',
      'Leads that become customers',
    ],
  },
  {
    id: 'drive-engagement',
    slug: 'drive-engagement',
    index: '03',
    title: 'Drive Engagement',
    navTitle: 'Drive Engagement',
    navDescription:
      'Social media marketing that gets your audience commenting on, sharing and saving your content.',
    icon: 'engagement',
    cardImage: engagementOverview,
    detailImage: engagementDetail,
    headline: 'Drive Engagement with Social Media Marketing',
    description:
      'As a performance marketing agency in the UAE, we run social media marketing that gets your audience commenting on, sharing and saving your content.',
    ctaLabel: 'Get my engagement plan',
    seoTitle: 'Social Media Marketing Agency UAE | Media247 Digital',
    seoDescription:
      'Media247 Digital is a performance marketing agency in the UAE. Our social media marketing gets your audience commenting on, sharing and saving your content.',
    highlights: [
      {
        title: 'An audience that knows your brand',
        body: 'We plan content around the questions and interests your customers already have. Over time, your page becomes somewhere people come back to.',
      },
      {
        title: 'Turning engaged followers into buyers',
        body: 'Engaged followers see retargeting ads for your products and offers. We connect social engagement to the sales and leads it brings in.',
      },
      {
        title: 'Monthly reviews tied to business results',
        body: 'Your reports show engagement rate, comments, shares and saves next to the traffic and leads from social. You can see whether your social media marketing is paying off.',
      },
    ],
    samplePlan: [
      'Pick the posts, videos or messages worth putting spend behind',
      'Reach people likely to care about the brand',
      'Watch which pieces hold attention past the first view',
      'Keep the formats that bring people back',
    ],
    metrics: [
      'Video views and watch time',
      'Messages and replies',
      'Saves and shares',
      'Return visits from engaged users',
    ],
  },
  {
    id: 'send-more-traffic',
    slug: 'send-more-traffic',
    index: '04',
    title: 'Send More Traffic',
    navTitle: 'Send More Traffic',
    navDescription:
      'Paid search, social and display ads that bring the right visitors to your website.',
    icon: 'traffic',
    cardImage: trafficOverview,
    detailImage: trafficDetail,
    headline: 'Send More Traffic with Paid Search and Display Ads',
    description:
      'Traffic is only useful when it lands on the right page. Our paid ads send visitors to the pages that matter most to your business, such as product, booking and sign-up pages.',
    ctaLabel: 'Get my traffic plan',
    seoTitle: 'PPC Agency UAE for Website Traffic | Media247 Digital',
    seoDescription:
      'Media247 Digital is a performance marketing agency in the UAE. Paid search, social and display ads that bring the right visitors to your website.',
    highlights: [
      {
        title: 'Clear targets before launch',
        body: 'We agree with you on the pages to promote and the actions that count as a good visit, such as viewing a product or starting a booking. Campaigns are built to hit those targets.',
      },
      {
        title: 'Paid search, social and display working together',
        body: 'Search ads catch people who are ready to act, and social and display ads reach people earlier in their research. As a performance marketing agency in the UAE, we plan all three under one budget.',
      },
      {
        title: 'Traffic reports that show where every visit came from',
        body: "Every month you get sessions, cost per click and time on site in one report, broken down by channel. If a channel sends clicks that leave straight away, we'll cut it.",
      },
    ],
    samplePlan: [
      'Check the landing page and what a useful visit looks like',
      'Buy traffic from people who match the offer',
      'Send them to the page built for that visit',
      'Keep the sources that lead to a second visit or a sale',
    ],
    metrics: [
      'Sessions from paid traffic',
      'Cost per visit',
      'Time on the landing page',
      'Visits that lead to a sale or enquiry',
    ],
  },
  {
    id: 'build-awareness',
    slug: 'build-awareness',
    index: '05',
    title: 'Build Awareness',
    navTitle: 'Build Awareness',
    navDescription:
      'Brand awareness campaigns across video and social media that keep your name in front of your audience.',
    icon: 'awareness',
    cardImage: awarenessOverview,
    detailImage: awarenessDetail,
    headline: 'Build Awareness with Video and Social Campaigns',
    description:
      'Our brand awareness campaigns plan how often your audience sees you, so your name stays familiar and your ads stay welcome.',
    ctaLabel: 'Get my awareness plan',
    seoTitle: 'Brand Awareness Agency UAE | Media247 Digital',
    seoDescription:
      "Media247 Digital runs brand awareness campaigns across video and social in the UAE, so your audience remembers your name when they're ready to buy.",
    highlights: [
      {
        title: 'Be the name they already know',
        body: "Video and social ads put your brand in front of future customers on the apps they scroll every day, so you're familiar by the time they're ready to buy.",
      },
      {
        title: 'Fresh creative across video and social',
        body: 'New formats and edits rotate in before people get bored of the old ones, so your audience keeps seeing your brand in different ways.',
      },
      {
        title: 'Proof that people remember you',
        body: "Every month you see reach, video views and branded search in one report. We'll show you whether more people are looking for your name.",
      },
    ],
    samplePlan: [
      'Agree who should know the brand and where they spend time',
      'Run video, display and social in those places',
      'Watch reach, frequency and whether people remember the brand',
      'Keep the placements that hold attention',
    ],
    metrics: [
      'Reach among the target audience',
      'Frequency',
      'Video completion',
      'Branded search and direct visits',
    ],
  },
  {
    id: 'launch-a-project',
    slug: 'launch-a-project',
    index: '06',
    title: 'Launch a Project or Brand',
    navTitle: 'Launch a Project or Brand',
    navDescription:
      'Launch marketing for new brands, branches and real estate projects, from the first teaser to opening day and beyond.',
    icon: 'launch',
    cardImage: launchOverview,
    detailImage: launchDetail,
    headline: 'Launch a Project or Brand with a Plan That Lasts',
    description:
      'Our launch marketing covers new brands, branches and real estate projects, building interest weeks before the date and keeping campaigns running after it.',
    ctaLabel: 'Plan my launch',
    seoTitle: 'Brand Launch Marketing Agency UAE | Media247 Digital',
    seoDescription:
      'Launch marketing for new brands, branches and real estate projects in the UAE, from the first teaser to opening day and beyond, by Media247 Digital.',
    highlights: [
      {
        title: 'Build interest before the date',
        body: 'We start weeks ahead with teasers, a waitlist and early content. The people who sign up become your first audience and your first customers.',
      },
      {
        title: 'One plan across every channel',
        body: 'Paid ads, social, creators and premium media run under one launch plan. Your message stays the same everywhere, and every result is tracked in one place.',
      },
      {
        title: 'Momentum that carries past launch week',
        body: 'Interest usually drops a few weeks after a launch. Follow-up campaigns reach the people who engaged early and turn that interest into leads, sales or bookings.',
      },
    ],
    samplePlan: [
      'Agree the launch audience, offer and the page they land on',
      'Build the first flight of ads, content and search around that offer',
      'Watch who arrives, who stays and who buys or enquires',
      'Keep the channels that bring people back after launch week',
    ],
    metrics: [
      'Launch reach',
      'Site or store visits',
      'Enquiries or first purchases',
      'Return visits after launch',
    ],
  },
  {
    id: 'premium-media-programmatic',
    slug: 'premium-media-programmatic',
    index: '07',
    title: 'Premium Media Programmatic',
    navTitle: 'Premium Media Programmatic',
    navDescription:
      'Programmatic advertising with premium placements on popular apps and news sites in the UAE.',
    icon: 'programmatic',
    cardImage: programmaticOverview,
    detailImage: programmaticDetail,
    headline: 'Premium Media Programmatic Advertising in the UAE',
    description:
      'Where your ad appears affects how people see your brand. Our premium programmatic advertising places you on popular apps and news sites that UAE audiences already trust.',
    ctaLabel: 'Get my media plan',
    seoTitle: 'Programmatic Advertising Agency UAE | Media247 Digital',
    seoDescription:
      'Programmatic advertising with premium placements on popular apps and news sites in the UAE. Guaranteed, preferred and private deals by Media247 Digital.',
    highlights: [
      {
        title: 'The biggest spot on the screen',
        body: "Skin takeovers and master placements wrap your brand around the app or site people are already using. It's hard to miss, which is the whole idea.",
      },
      {
        title: 'The deals behind the premium spots',
        body: 'The best placements are booked through guaranteed, preferred or private deals. We handle the setup on the platform or with the publisher directly.',
      },
      {
        title: 'Know where every placement ran',
        body: "Every month you see impressions, viewability and results for each placement. We'll tell you which spots earned their budget.",
      },
    ],
    samplePlan: [
      'Agree the audience, the inventory standard and the outcome',
      'Buy display, video and app placements that meet that standard',
      'Watch viewability, completion and the visits that follow',
      'Keep the placements that send people who stay',
    ],
    metrics: [
      'Viewable impressions',
      'Video completion',
      'Site visits from the buy',
      'Sales or leads tied to the campaign',
    ],
  },
];

export function getSolutionBySlug(slug) {
  return SOLUTIONS.find((item) => item.slug === slug) || null;
}
