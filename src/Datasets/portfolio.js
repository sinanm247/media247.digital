// Portfolio text content. Media for each client lives in
// src/assets/Portfolio/<slug>/ and is resolved by portfolioAssets.js.
// Gallery file prefixes map to detail sections: social-*, performance-*,
// seo-*, search-*, shoot-* (content), web-*, brand-*. reel-*/film-*/ad-*/post-*
// stay in the campaign showreel (and More creatives when there are extras).

export const PORTFOLIO_INDUSTRIES = [
  { id: 'real-estate', label: 'Real Estate' },
  { id: 'automotive', label: 'Automotive' },
  { id: 'wellness-lifestyle', label: 'Wellness & Lifestyle' },
  { id: 'sports', label: 'Sports & Sporting Goods' },
  { id: 'retail-fashion', label: 'Retail & Fashion' },
  { id: 'food-beverage', label: 'Food & Beverage' },
  { id: 'furniture', label: 'Furniture & Home Furnishing' },
  { id: 'beauty', label: 'Beauty & Personal Care' },
  { id: 'healthcare', label: 'Healthcare & Aesthetics' },
  { id: 'pet-care', label: 'Pet Care & Retail' },
  { id: 'digital-services', label: 'Domain, Hosting & Digital Services' },
  { id: 'software', label: 'Software & SaaS' },
  { id: 'printing', label: 'Printing' },
  { id: 'advertising', label: 'Advertising' },
  { id: 'digital-marketing', label: 'Digital Marketing' },
];

export const PORTFOLIO_CLIENTS = [
  // ── Real Estate ─────────────────────────────────────────────────────────
  {
    slug: 'source-of-fate',
    objective: 'Event launch registration',
    client: 'Source of Fate',
    industry: 'real-estate',
    services: ['Paid Ads'],
    cover: 'reel-01',
    headline: '474 launch registrations in 60 days.',
    summary:
      'Source of Fate Properties needed people registered for a project launch event. We ran the campaign on display, native and YouTube at the same time, and moved budget toward whichever format brought registrations in for less.',
    stats: [
      { value: '474', label: 'Registrations in 60 days' },
      { value: '37%', label: 'Qualification rate' },
    ],
    caseStudy: {
      tactics: [
        'Display, native and YouTube placements running together to reach more buyers.',
        'Budget shifted between formats during the flight to bring the average cost per lead down.',
      ],
      results: ['474 registrations in 60 days.', '37% of those registrations qualified.'],
      platforms: 'Display, Video, Native, YouTube',
      formats: 'Static and video ads',
      takeaway: 'Running several channels at once gave the launch volume, and the budget shifts kept the cost per lead in check.',
    },
    gallery: [
      { file: 'reel-01', caption: 'Sunshine Bay launch reel' },
      { file: 'ad-01', caption: 'Miraggio launch ad, from AED 1.2 million' },
    ],
  },
  {
    slug: 'allegiance',
    objective: 'Pre-launch registration',
    client: 'Allegiance Real Estate',
    industry: 'real-estate',
    services: ['Paid Ads'],
    cover: 'reel-02',
    headline: '1,056 pre-launch registrations in 90 days.',
    summary:
      'Allegiance asked for a pre-launch campaign aimed at Chinese-speaking buyers. The ads, the copy and the placements were all built for that one audience.',
    stats: [
      { value: '1,056', label: 'Registrations in 90 days' },
      { value: '43%', label: 'Qualification rate' },
    ],
    caseStudy: {
      tactics: [
        'Targeting focused on Chinese-speaking audiences, as the client requested.',
        'Creatives and ad copy written for the Chinese market.',
        'Placements adjusted through the flight to get the most registrations.',
      ],
      results: ['1,056 registrations in 90 days.', '43% qualification rate.'],
      platforms: 'Meta and Google Search',
      formats: 'Static and video ads on Meta, search ads on Google',
      takeaway: 'Targeting one language group closely produced a large, qualified pre-launch list.',
    },
    gallery: [
      { file: 'reel-01', caption: 'Show apartment walkthrough' },
      { file: 'reel-02', caption: 'Masterplan model presentation' },
    ],
  },
  {
    slug: 'almal',
    objective: 'Lead generation',
    client: 'Almal Real Estate',
    industry: 'real-estate',
    services: ['Paid Ads'],
    cover: 'ad-01',
    headline: '300 leads in 45 days from UAE and GCC buyers.',
    summary:
      'Almal wanted high-net-worth buyers in the UAE and the GCC for The One. We paired video creatives with lead ads on Meta, and bid on the high-volume search terms on Google.',
    stats: [
      { value: '300', label: 'Leads in 45 days' },
      { value: '28%', label: 'Qualification rate' },
    ],
    caseStudy: {
      tactics: [
        'High-net-worth audiences in the UAE and GCC, reached with video creatives and lead ads.',
        'High search-volume keywords, using a mix of phrase, broad and exact match.',
      ],
      results: ['300 leads in 45 days.', '28% qualification rate.'],
      platforms: 'Meta and Google Search',
      formats: 'Search text ads, static and video ads on Meta',
      takeaway: 'The keyword mix and the premium audience brought in volume and quality in a short window.',
    },
    gallery: [
      { file: 'ad-01', caption: 'The One by Almal, render reveal' },
      { file: 'ad-02', caption: 'Community ad' },
    ],
  },
  {
    slug: 'trident-luxury',
    objective: 'Lead generation',
    client: 'Trident Luxury',
    industry: 'real-estate',
    services: ['Paid Ads', 'Website Development'],
    website: 'https://tridentluxury.ae/',
    featured: true,
    cover: 'web-01',
    headline: '70 leads in 30 days, plus the advisory website.',
    summary:
      'Trident promotes projects such as Sobha Central and Binghatti Aquarise. We ran the lead campaigns on Meta and Google, and built the website that opens on a project and ends on a consultation form.',
    stats: [
      { value: '70', label: 'Leads in 30 days' },
      { value: '31%', label: 'Qualification rate' },
      { value: 'AED 196M+', label: 'Transactions shown on the site' },
    ],
    caseStudy: {
      tactics: [
        'Meta instant forms with mobile number checks, so fewer fake leads came through.',
        'Google keywords researched from each project landing page, with bids adjusted through the flight.',
        'Landing pages redesigned to convert more of the paid traffic.',
        'A website that opens on a project, then the advisory, the developer partners and a consultation form.',
      ],
      results: ['70 leads in 30 days.', '31% qualification rate.'],
      platforms: 'Meta, Google Search, website',
      formats: 'Search text ads, static and video ads, responsive web',
      takeaway: 'Checking the phone number on the form and fixing the landing page brought better leads in faster.',
    },
    gallery: [
      { file: 'reel-01', caption: 'Project reel' },
      { file: 'ad-01', caption: '25+ years of experience' },
      { file: 'ad-02', caption: 'Binghatti 1BR offer' },
      { file: 'web-01', caption: 'Website, home page' },
      { file: 'web-02', caption: 'Website on every screen size' },
    ],
  },
  {
    slug: 'water-world-realty',
    objective: 'Lead generation',
    client: 'Waterworld Realty',
    industry: 'real-estate',
    services: ['Paid Ads', 'Social Media Management'],
    cover: 'reel-02',
    headline: '378 leads in 45 days. Instagram reach up 15.4K%.',
    summary:
      'Waterworld Realty hired us for lead generation and for its Instagram. Lead ads went to buyers across the GCC, and the Instagram plan combined reels, a fixed posting schedule and paid promotion.',
    stats: [
      { value: '378', label: 'Leads in 45 days' },
      { value: '27%', label: 'Qualification rate' },
      { value: '15.4K%', label: 'Increase in Instagram reach' },
    ],
    caseStudy: {
      tactics: [
        'A GCC audience reached with static, video and carousel ads.',
        'Google Search limited to long-tail, exact-match keywords to raise click-through and lower cost per lead.',
        'Reels made for the account, posted on a fixed schedule.',
        'Ad campaigns behind the posts, with weekly reporting.',
      ],
      results: [
        '378 leads in 45 days, with a 27% qualification rate.',
        'Instagram reach up 15.4K%, to 15.5K accounts.',
        '99% of that reach came from paid ads.',
      ],
      platforms: 'Meta, Instagram, Google Search',
      formats: 'Static, video and carousel on Meta, search ads on Google, reels',
      takeaway: 'Mixing ad formats with exact-match keywords kept leads coming in at a sensible cost.',
    },
    socialDetails: [
      'Instagram reach up 15.4K%, to 15.5K accounts.',
      '99% of that reach came from paid promotion behind the posts.',
      'Reels and a fixed posting schedule kept the grid active.',
    ],
    gallery: [
      { file: 'reel-01', caption: 'Community walkthrough' },
      { file: 'reel-02', caption: 'Presenter-led reel' },
      { file: 'social-01', caption: 'Instagram grid', framed: true },
    ],
  },
  {
    slug: 'propwise',
    objective: 'Lead generation',
    client: 'Propwise',
    industry: 'real-estate',
    services: ['Paid Ads'],
    cover: 'ad-01',
    headline: '120 leads in 30 days at a 37% qualification rate.',
    summary:
      'Propwise is a guide to buying property in Dubai. We built a landing page for people interested in Dubai real estate, retargeted its visitors on Meta, and kept Google Search to high-intent keywords only.',
    stats: [
      { value: '120', label: 'Leads in 30 days' },
      { value: '37%', label: 'Qualification rate' },
    ],
    caseStudy: {
      tactics: [
        'A landing page built for people interested in Dubai real estate.',
        'Meta ads retargeting site visitors to lower the cost per acquisition.',
        'High-intent, exact-match keywords only on Google Search, to raise click-through and lower cost per lead.',
      ],
      results: ['120 leads in 30 days.', '37% qualification rate.'],
      platforms: 'Meta and Google Search',
      formats: 'Static, video and carousel on Meta, search ads on Google',
      takeaway: 'Exact-match keywords and retargeting cut the cost of each lead sharply.',
    },
    gallery: [
      { file: 'reel-01', caption: 'Park Greens 2 market data reel' },
      { file: 'ad-01', caption: 'Introducing Propwise' },
      { file: 'ad-02', caption: 'Dubai property FAQs' },
    ],
  },
  {
    slug: 'gbs-development-group',
    objective: 'Lead generation',
    client: 'GBS Development Group',
    industry: 'real-estate',
    services: ['Paid Ads'],
    cover: 'ad-01',
    headline: 'Arabic campaigns cut cost per lead by 35%.',
    summary:
      'GBS wanted Arabic-speaking buyers across the GCC for River’s Edge and The Ramsay. We ran the lead campaigns fully in Arabic, from the ad copy to the creatives.',
    stats: [
      { value: '220', label: 'Leads in 30 days' },
      { value: '45%', label: 'Qualification rate' },
      { value: '35%', label: 'Lower cost per lead' },
    ],
    caseStudy: {
      tactics: [
        'Lead generation campaigns run in Arabic, with localised ad copy and creatives.',
        'Targeting focused on Arabic-speaking audiences in the GCC.',
      ],
      results: ['220 leads in 30 days.', '45% qualification rate.', 'Cost per lead down 35%.'],
      platforms: 'Meta and Google Search',
      formats: 'Search text ads, static and video ads on Meta',
      takeaway: 'Arabic campaigns lowered the cost per lead by 35% while lead volume from the region grew.',
    },
    gallery: [
      { file: 'ad-01', caption: 'River’s Edge' },
      { file: 'ad-02', caption: 'The Ramsay' },
    ],
  },
  {
    slug: 'crystal-bay',
    objective: 'Launch and site updates',
    client: 'Crystal Bay Development',
    industry: 'real-estate',
    services: ['Content Creation', 'Social Media Management'],
    cover: 'reel-02',
    headline: 'Launch reel and on-site construction updates.',
    summary:
      'Crystal Bay Development needed content that shows buyers how the project is progressing. We cut a launch reel and filmed construction updates on site for its social channels.',
    caseStudy: {
      tactics: [
        'A short launch reel cut for Instagram.',
        'Construction updates filmed on site, so buyers can see the progress for themselves.',
      ],
      platforms: 'Instagram',
      formats: 'Reels',
      takeaway: 'A regular construction update gives off-plan buyers proof that the building is going up.',
    },
    gallery: [
      { file: 'reel-01', caption: 'Que by Crystal Bay, launch reel' },
      { file: 'reel-02', caption: 'Construction update' },
    ],
  },
  {
    slug: 'genesys-global',
    objective: 'Project video content',
    client: 'Genesys Global',
    industry: 'real-estate',
    services: ['Content Creation', 'Social Media Management'],
    cover: 'film-01',
    headline: 'Presenter-led reel and a construction update film.',
    summary:
      'For Genesys Global we produced a presenter-led reel about the market and a construction update film that walks through the finished villas.',
    caseStudy: {
      tactics: [
        'A presenter talking to camera, cut as a vertical reel with on-screen captions.',
        'A landscape construction update filmed around the completed community.',
      ],
      platforms: 'Instagram, YouTube',
      formats: 'Reels and landscape video',
      takeaway: 'One shoot gives the sales team a talking point and a progress update to share.',
    },
    gallery: [
      { file: 'reel-01', caption: 'Presenter-led reel' },
      { file: 'film-01', caption: 'Construction update' },
    ],
  },

  // ── Automotive ──────────────────────────────────────────────────────────
  {
    slug: 'car-buying-zone',
    objective: 'Lead generation',
    client: 'Car Buying Zone',
    industry: 'automotive',
    services: ['Paid Ads'],
    cover: 'ad-02',
    headline: '1,200+ qualified seller leads in six months.',
    summary:
      'Car Buying Zone buys cars from private sellers in Dubai. We reached people searching to sell a car fast, then used video testimonials and remarketing to bring them back to book an inspection.',
    stats: [
      { value: '1,200+', label: 'Qualified leads in 6 months' },
      { value: '28%', label: 'Lower cost per lead than competitors' },
      { value: '40%', label: 'More direct website bookings' },
    ],
    caseStudy: {
      tactics: [
        'High-intent Google Search campaigns around “sell car Dubai fast”.',
        'Meta video testimonials to build trust with sellers.',
        'Dynamic remarketing to bring website visitors back.',
      ],
      results: [
        'Over 1,200 qualified leads in six months.',
        'Cost per lead 28% lower than competitors.',
        'Direct website bookings up 40%.',
      ],
      platforms: 'Google and Meta',
      formats: 'Google Search ads, static and video ads on Meta',
      takeaway: 'Testimonials built trust, and the search terms found people who were ready to sell.',
    },
    gallery: [
      { file: 'reel-01', caption: 'Bring your car for inspection' },
      { file: 'reel-02', caption: 'Inspection walkaround' },
      { file: 'ad-02', caption: 'Selling your car?', more: true },
      { file: 'ad-01', caption: 'Got 20 minutes?', more: true },
    ],
  },
  {
    slug: 'andaleeb-cars',
    objective: 'Lead generation',
    client: 'Andaleeb Cars',
    industry: 'automotive',
    services: ['Paid Ads'],
    cover: 'ad-01',
    headline: '420+ leads in three months, with 22% turning into sales.',
    summary:
      'Andaleeb Cars wanted more people selling and buying used cars through its showroom. Search ads caught the intent, and retargeting with real car deals brought visitors back.',
    stats: [
      { value: '420+', label: 'Leads in 3 months' },
      { value: '35%', label: 'Lower cost per lead than benchmark' },
      { value: '22%', label: 'Lead-to-sale conversion' },
    ],
    caseStudy: {
      tactics: [
        'Google Search ads on “sell my car Dubai” and “used car dealers”.',
        'Meta retargeting with static creatives of current car deals.',
        'Video ads that show how simple selling a car is.',
      ],
      results: [
        'More than 420 leads in three months.',
        'Average cost per lead 35% below the industry benchmark.',
        '22% of leads became sales.',
      ],
      platforms: 'Google and Meta',
      formats: 'Google Search ads, static and video ads on Meta',
      takeaway: 'Clear keyword targeting and retargeting raised both the number and the quality of leads.',
    },
    gallery: [
      { file: 'reel-01', caption: 'Showroom reel' },
      { file: 'ad-01', caption: 'Maserati Ghibli', more: true },
      { file: 'ad-02', caption: 'BMW i4', more: true },
    ],
  },

  // ── Wellness & Lifestyle ────────────────────────────────────────────────
  {
    slug: 'soul-senses',
    objective: 'Massage booking leads',
    client: 'Soul Senses Spa & Wellness',
    industry: 'wellness-lifestyle',
    services: ['Paid Ads', 'SEO', 'Website Development'],
    cover: 'reel-03',
    headline: '320+ booking leads at AED 20 per qualified lead.',
    summary:
      'Soul Senses wanted more massage bookings from premium clients. Search ads caught people looking for a spa, Meta video showed the rooms and treatments, and Snapchat filters ran around five-star hotels.',
    stats: [
      { value: '320+', label: 'Booking leads in 3 months' },
      { value: 'AED 20', label: 'Average qualified cost per lead' },
      { value: '45%', label: 'Leads that booked' },
    ],
    caseStudy: {
      tactics: [
        'Google Search targeting “luxury massage Dubai” and “spa near me”.',
        'Meta video ads showing the spa interiors and treatments.',
        'Snapchat geo-filters around five-star hotels and residential areas.',
      ],
      results: [
        'More than 320 premium booking leads in three months.',
        'Average qualified cost per lead of AED 20, below the industry average.',
        '45% of leads became confirmed bookings.',
      ],
      platforms: 'Google Ads, Meta, Snapchat',
      formats: 'Display, video and search ads',
      takeaway: 'Premium visuals and tight local targeting brought in the right spa clients.',
    },
    seoDetails: [
      'Organic search users rose from 4,589 to 4,964 month on month.',
      'Ranks #1 for “spa”, “massage spa” and “soul senses spa”.',
      'On-page work, local SEO and AI search visibility across ChatGPT and Google AI.',
    ],
    gallery: [
      { file: 'reel-01', caption: 'Hot stone ritual' },
      { file: 'reel-02', caption: 'AED 29 premium add-on' },
      { file: 'reel-03', caption: 'Treatment room' },
      { file: 'seo-1', caption: 'SEO dashboard', service: 'seo' },
    ],
  },
  {
    slug: 'spaces-salon',
    objective: 'Lead generation',
    client: 'Spaces Salon',
    industry: 'wellness-lifestyle',
    services: ['Paid Ads'],
    cover: 'ad-01',
    headline: '180+ service bookings in two months.',
    summary:
      'Spaces Salon wanted to fill its chairs with seasonal hair, nail and facial packages. Carousel ads carried the offers, stylist videos showed the skill, and retargeting brought past visitors back with a limited discount.',
    stats: [
      { value: '180+', label: 'Bookings in 2 months' },
      { value: '6.1%', label: 'Engagement on video ads' },
      { value: 'AED 25', label: 'Average cost per lead' },
    ],
    caseStudy: {
      tactics: [
        'Carousel ads promoting seasonal hair, nail and facial packages.',
        'Video tutorials showing what the stylists can do.',
        'Retargeting past website visitors with limited-time discounts.',
      ],
      results: [
        'More than 180 service bookings in two months.',
        '6.1% engagement rate on video ads.',
        'Average cost per lead of AED 25.',
      ],
      platforms: 'Meta',
      formats: 'Display and video ads',
      takeaway: 'Lifestyle creatives and clear offers brought in new clients who came back.',
    },
    gallery: [
      { file: 'reel-01', caption: 'Nail art reel' },
      { file: 'ad-01', caption: 'Styling team', more: true },
      { file: 'ad-02', caption: 'Hair treatment', more: true },
    ],
  },
  {
    slug: 'xreal',
    objective: 'Awareness, store visits & online sales',
    client: 'XREAL',
    industry: 'wellness-lifestyle',
    services: ['Paid Ads'],
    featured: true,
    cover: 'ad-01',
    headline: '2.9M impressions and a 3.4x return on ad spend.',
    summary:
      'XREAL needed awareness for its AR glasses, more in-store demos and more online sales. We ran demo videos on TikTok, use-case videos on Meta, and DV360 around tech and gaming communities.',
    stats: [
      { value: '2.9M', label: 'Impressions in 3 months' },
      { value: '28%', label: 'More in-store demo visits' },
      { value: '3.4x', label: 'Return on ad spend' },
    ],
    caseStudy: {
      tactics: [
        'TikTok videos demonstrating the glasses in use.',
        'Meta video ads showing everyday use cases.',
        'DV360 campaigns around tech and gaming communities.',
      ],
      results: [
        '2.9 million impressions in three months.',
        'In-store demo visits up 28%.',
        'Online conversions up 35%, at a 3.4x return on ad spend.',
      ],
      platforms: 'Meta, DV360, TikTok',
      formats: 'Display and video ads',
      takeaway: 'Video demos and targeted placements turned awareness into store visits and sales.',
    },
    gallery: [
      { file: 'post-01', caption: 'XREAL One promo, AED 2,399' },
      { file: 'post-02', caption: 'Air 2 Ultra promo, AED 3,499' },
      { file: 'post-03', caption: 'XREAL One Pro promo, AED 3,099' },
      { file: 'ad-01', caption: 'Campaign key visual', more: true },
      { file: 'ad-02', caption: 'Product shot', more: true },
    ],
  },

  // ── Sports & Sporting Goods ─────────────────────────────────────────────
  {
    slug: 'hoka',
    objective: 'Awareness & footfalls',
    client: 'HOKA',
    industry: 'sports',
    services: ['Paid Ads'],
    cover: 'ad-01',
    headline: '3.5M impressions and 18% more flagship footfall.',
    summary:
      'HOKA wanted more runners walking into its UAE flagship stores. We ran YouTube pre-roll with athletes in the shoes, Meta carousels with the product details, and a Snapchat try-on lens.',
    stats: [
      { value: '3.5M', label: 'Impressions across the UAE' },
      { value: '18%', label: 'Footfall uplift in flagship stores' },
      { value: '42%', label: 'Video completion rate' },
    ],
    caseStudy: {
      tactics: [
        'YouTube pre-roll featuring athletes wearing HOKA shoes.',
        'Meta carousel ads with product highlights.',
        'A Snapchat AR lens so people could try the shoes on.',
      ],
      results: [
        '3.5 million impressions across the UAE in three months.',
        'Footfall in flagship stores up 18%.',
        '42% video completion rate.',
      ],
      platforms: 'Meta, DV360, Snapchat',
      formats: 'Display, video, YouTube',
      takeaway: 'The AR lens and athlete videos raised brand visibility and brought people into the stores.',
    },
    gallery: [
      { file: 'ad-01', caption: 'Trail campaign visual' },
      { file: 'ad-02', caption: 'Cielo X1 sponsored post' },
      { file: 'ad-03', caption: 'Lifestyle visual' },
    ],
  },
  {
    slug: 'crep-protect',
    objective: 'Awareness & online sales',
    client: 'Crep Protect',
    industry: 'sports',
    services: ['Paid Ads'],
    cover: 'ad-02',
    headline: 'E-commerce sales up 40% in two months.',
    summary:
      'Crep Protect sells sneaker cleaning and protection kits. We ran sneaker-focused content with the community on TikTok and Meta, and Google Shopping ads that send buyers straight to the Cure kit.',
    stats: [
      { value: '40%', label: 'E-commerce sales uplift in 2 months' },
      { value: '4.5x', label: 'Return on ad spend on TikTok' },
      { value: '8%', label: 'Engagement on sneaker content' },
    ],
    caseStudy: {
      tactics: [
        'Influencer and community content made for sneaker fans.',
        'Short product videos on TikTok and Meta showing the kits at work.',
        'Google Search and Shopping ads for the Cure kit, opening on the product page with its reviews.',
      ],
      results: [
        'E-commerce sales up 40% in two months.',
        '4.5x return on ad spend on TikTok.',
        '8% engagement rate on sneaker-focused content.',
      ],
      platforms: 'TikTok, Meta, Google Search and Shopping',
      formats: 'Video, static and shopping ads',
      takeaway: 'Content made with the sneaker community raised awareness and sales together.',
    },
    searchDetails: [
      'Google Search and Shopping ads for the Cure kit.',
      'Ads open on the product page with reviews visible.',
      'Part of a mix that lifted e-commerce sales 40% in two months.',
    ],
    gallery: [
      { file: 'ad-02', caption: 'Product in action' },
      { file: 'ad-01', caption: 'Product range' },
      { file: 'search-01', caption: 'Cure kit product page from Google Shopping' },
    ],
  },
  {
    slug: 'spoqs',
    objective: 'Brand identity',
    client: 'Spoqs',
    industry: 'sports',
    services: ['Branding'],
    cover: 'brand-02',
    headline: 'A fox mark and kit for a sports brand.',
    summary:
      'Spoqs needed a brand that feels at home on the pitch and on merch. We designed the fox mark, the wordmark and the colour system, then applied it across stationery, caps, apparel and packaging.',
    caseStudy: {
      tactics: [
        'A geometric fox mark paired with a bold Spoqs wordmark.',
        'An orange, navy and white palette that works on kits and print.',
        'Applications across stationery, caps, apparel, bottles and packaging.',
      ],
      platforms: 'Print, apparel, packaging',
      formats: 'Brand identity',
      takeaway: 'One mark and a tight colour set make the brand readable on a card or a stadium bench.',
    },
    gallery: [
      { file: 'brand-01', caption: 'Mark, cards and packaging' },
      { file: 'brand-02', caption: 'Merch on the pitch' },
      { file: 'brand-03', caption: 'Stationery set' },
    ],
  },

  // ── Retail & Fashion ────────────────────────────────────────────────────
  {
    slug: 'cray',
    objective: 'Awareness & online sales',
    client: 'CRAY',
    industry: 'retail-fashion',
    services: ['Paid Ads'],
    featured: true,
    cover: 'ad-01',
    headline: 'Return on ad spend up 2.35x, click-through up 2.5x.',
    summary:
      'CRAY wanted more online orders without giving up margin. ROAS was 3.40 before we started, and the goal was to double that efficiency while order volume kept growing.',
    stats: [
      { value: '2.35x', label: 'Increase in ROAS efficiency' },
      { value: '2.5x', label: 'Better click-through with new creatives' },
      { value: '3.40', label: 'ROAS before optimisation' },
    ],
    caseStudy: {
      tactics: [
        'Campaigns set up to drive online sales at a profit.',
        'Order volume scaled without cutting margins.',
        'Creatives refreshed regularly to keep click-through rising.',
      ],
      results: [
        'ROAS efficiency up 2.35x.',
        'Order volume grew a lot while the account stayed profitable.',
        'Click-through rate improved 2.5x with refreshed creatives.',
        'The growth funded reinvestment into future collections.',
      ],
      platforms: 'Meta, DV360, TikTok',
      formats: 'Display and video ads',
      takeaway: 'Online orders grew and the ad budget worked harder at the same time.',
    },
    gallery: [
      { file: 'ad-01', caption: 'Collection campaign' },
      { file: 'ad-02', caption: 'Awareness and online sales' },
      { file: 'ad-03', caption: 'Lookbook' },
    ],
  },

  // ── Food & Beverage ─────────────────────────────────────────────────────
  {
    slug: 'zuri-phuket',
    objective: 'Online table bookings',
    client: 'Zuri Phuket Restaurant',
    industry: 'food-beverage',
    services: ['Paid Ads', 'Content Creation'],
    cover: 'reel-03',
    headline: 'Table reservations up 25% in two months.',
    summary:
      'Zuri is a restaurant in Phuket that wanted more online table bookings. Search ads went after diners looking for a romantic dinner, and Meta videos showed the room, the dishes and the live music.',
    stats: [
      { value: '25%', label: 'More table reservations' },
      { value: 'THB 90', label: 'Average cost per booking' },
      { value: '40%', label: 'Higher click-through with video' },
    ],
    caseStudy: {
      tactics: [
        'Google Ads on “best restaurants in Phuket” and “romantic dining Phuket”.',
        'Meta video ads showing the setting, signature dishes and live music.',
        'Retargeting people who viewed the booking page.',
      ],
      results: [
        'Table reservations up 25% within two months.',
        'Average cost per booking lead of THB 90.',
        'Click-through rate up 40% with video ads.',
      ],
      platforms: 'Meta, Google Ads',
      formats: 'Display, video and search ads',
      takeaway: 'Videos of the setting and the food turned more viewers into bookings.',
    },
    gallery: [
      { file: 'reel-01', caption: 'Turkish menu' },
      { file: 'reel-02', caption: 'Dining room' },
      { file: 'reel-03', caption: 'Sunset cocktails' },
      { file: 'post-01', caption: 'Buy 1 get 1 cocktails' },
      { file: 'post-02', caption: 'Draft beer' },
      { file: 'post-03', caption: 'Wine on the house' },
    ],
  },
  {
    slug: 'trump-international-golf-club',
    objective: 'Reels for the club',
    client: 'Trump International Golf Club Dubai',
    industry: 'food-beverage',
    services: ['Content Creation', 'Social Media Management'],
    cover: 'reel-02',
    headline: 'Reels for the club’s dining and seasonal events.',
    summary:
      'Trump International Golf Club Dubai needed social content for its restaurant and seasonal events. We filmed on site and cut vertical reels for the cabanas and the Christmas brunch.',
    caseStudy: {
      tactics: [
        'Filming on site at the club, with the setting kept in every shot.',
        'Event reels cut for Instagram, one for each occasion.',
      ],
      platforms: 'Instagram',
      formats: 'Reels',
      takeaway: 'Each event gets its own reel, filmed where it happens.',
    },
    gallery: [
      { file: 'reel-01', caption: 'Cabanas' },
      { file: 'reel-02', caption: 'Christmas brunch' },
    ],
  },

  // ── Furniture & Home Furnishing ─────────────────────────────────────────
  {
    slug: 'al-huzaifa',
    objective: 'Lead generation',
    client: 'Al Huzaifa Furniture',
    industry: 'furniture',
    services: ['Social Media Management', 'Paid Ads'],
    featured: true,
    cover: 'social-01',
    headline: '1.2M Instagram views and 27% more showroom visits.',
    summary:
      'We manage three Instagram accounts for Al Huzaifa and run its paid media. Each account has its own content plan and production, and the ads bring people into the showroom.',
    stats: [
      { value: '1.2M', label: 'Instagram views' },
      { value: '2.1M', label: 'Ad impressions in 2 months' },
      { value: '27%', label: 'More showroom walk-ins' },
    ],
    caseStudy: {
      tactics: [
        'A separate content strategy and production plan for each of the three Instagram accounts.',
        'Display campaigns on lifestyle and home décor sites.',
        'Meta video ads showing the furniture collections.',
        'Influencer collaborations to raise brand presence.',
      ],
      results: [
        '1.2 million views on Instagram, with reach up 41.4%.',
        'On Pinterest, impressions up 19%, engagements up 8.4% and saves up 9.2%.',
        '2.1 million ad impressions across the UAE in two months.',
        '5.2% engagement on Meta videos and 27% more showroom walk-ins.',
      ],
      platforms: 'Instagram, Pinterest, Meta, Google Search',
      formats: 'Reels, static and video ads, search ads',
      takeaway: 'Lifestyle creatives built brand recall and brought people into the showroom.',
    },
    socialDetails: [
      '1.2 million Instagram views, with reach up 41.4%.',
      'Three accounts, each with its own content plan and production.',
      '27% more showroom walk-ins alongside the social work.',
    ],
    gallery: [
      { file: 'reel-01', caption: 'Product detail' },
      { file: 'reel-02', caption: 'Showroom texture' },
      { file: 'ad-01', caption: 'The Diva Way' },
      { file: 'social-01', caption: 'Three Instagram accounts' },
    ],
  },

  // ── Beauty & Personal Care ──────────────────────────────────────────────
  {
    slug: 'nml-hair-care',
    objective: 'Social media growth',
    client: 'NML Hair Care',
    industry: 'beauty',
    services: ['Social Media Management', 'Content Creation', 'Paid Ads'],
    featured: true,
    cover: 'social-01',
    headline: 'Reach up 1.7K%, with 110.5K views on the reels.',
    summary:
      'We run the No More Lice UAE and NML Haircare UAE Instagram accounts under one plan. The plan is built on regular posting, reels we film, paid promotion and regular performance reports.',
    stats: [
      { value: '1.7K%', label: 'Increase in total reach' },
      { value: '2,022', label: 'Accounts reached through ads' },
      { value: '110.5K', label: 'Reel views' },
    ],
    caseStudy: {
      tactics: [
        'One social media plan across both Instagram accounts.',
        'Short-form videos made for reels, with a presenter on camera.',
        'Ads set up for conversions behind the best posts.',
        'Regular analytics reports that decide what gets made next.',
      ],
      results: [
        'Total reach up 1.7K%, to 2,228 accounts.',
        '2,022 of those accounts came from ads.',
        'The reels drew 110.5K views.',
      ],
      platforms: 'Instagram',
      formats: 'Reels and paid promotion',
      takeaway: 'Posting often and promoting the best reels grew the account fast.',
    },
    socialDetails: [
      'Total reach up 1.7K%, to 2,228 accounts.',
      '2,022 of those accounts came from ads behind the posts.',
      'Reels drew 110.5K views across both Instagram accounts.',
    ],
    contentDetails: [
      'Presenter-led reels filmed for No More Lice UAE and NML Haircare UAE.',
      'One production plan feeds both accounts.',
      'Analytics decide which formats get made next.',
    ],
    gallery: [
      { file: 'reel-01', caption: 'Presenter-led reel' },
      { file: 'reel-02', caption: 'Treatment explainer' },
      { file: 'social-01', caption: 'Reels and results' },
      { file: 'shoot-01', caption: 'On set' },
    ],
  },

  // ── Healthcare & Aesthetics ─────────────────────────────────────────────
  {
    slug: 'raiboy',
    objective: 'Clinic reel',
    client: 'Raiboy',
    industry: 'healthcare',
    services: ['Content Creation'],
    cover: 'reel-01',
    headline: 'Presenter-led reel for an aesthetics clinic.',
    summary:
      'Raiboy wanted a reel that explains how the clinic picks a treatment for each patient. We filmed a presenter in the clinic and cut it for Instagram with captions on screen.',
    caseStudy: {
      tactics: [
        'A presenter talking to camera inside the clinic.',
        'Captions on screen so the reel works with the sound off.',
      ],
      platforms: 'Instagram',
      formats: 'Reels',
      takeaway: 'A person explaining the approach builds more trust than a list of treatments.',
    },
    gallery: [{ file: 'reel-01', caption: 'Clinic reel' }],
  },

  // ── Pet Care & Retail ───────────────────────────────────────────────────
  {
    slug: '123-elite-paws',
    objective: 'Brand, social & website',
    client: '123 Elite Paws',
    industry: 'pet-care',
    services: ['Branding', 'Social Media Management', 'Paid Ads', 'Website Development'],
    website: 'https://123elitepaws.ae/',
    cover: 'reel-02',
    headline: 'Brand, social reels, paid ads and the website.',
    summary:
      '123 Elite Paws is a pet store and grooming service in Dubai. We worked on the brand, made the social reels, ran the paid ads and built the website.',
    caseStudy: {
      tactics: [
        'Reels that feature the pets themselves, from grooming day to the pet taxi.',
        'Paid ads behind the reels that performed best.',
        'A custom website with the same playful look as the brand.',
      ],
      platforms: 'Instagram, Meta, website',
      formats: 'Reels, paid social, responsive web',
      takeaway: 'The brand, the reels and the website all share one voice.',
    },
    gallery: [
      { file: 'reel-01', caption: 'Pet taxi' },
      { file: 'reel-02', caption: 'Best friends' },
      { file: 'reel-03', caption: 'Grooming day' },
      { file: 'web-01', caption: 'A website with personality' },
      { file: 'film-01', caption: 'Website walkthrough', service: 'web' },
    ],
  },

  // ── Domain, Hosting & Digital Services ──────────────────────────────────
  {
    slug: 'gatehills',
    objective: 'Skit-style reels',
    client: 'Gatehills',
    industry: 'digital-services',
    services: ['Social Media Management', 'Paid Ads'],
    cover: 'reel-02',
    headline: 'Skit-style reels about everyday website problems.',
    summary:
      'Gatehills sells domains, hosting and digital services. We wrote and filmed short skits around problems its customers know, like visitors leaving a site before checkout, and ran ads behind them.',
    caseStudy: {
      tactics: [
        'Short skits built around real website and hosting problems.',
        'Reels filmed outdoors and in the office, with captions on screen.',
        'Paid promotion behind the reels.',
      ],
      platforms: 'Instagram, Meta',
      formats: 'Reels and paid social',
      takeaway: 'A familiar problem gets people to watch a hosting ad.',
    },
    gallery: [
      { file: 'reel-01', caption: 'Who is he talking to?' },
      { file: 'reel-02', caption: 'Leaving before checkout' },
    ],
  },

  // ── Software & SaaS ─────────────────────────────────────────────────────
  {
    slug: 'voxbee',
    objective: 'Reel series',
    client: 'Voxbee',
    industry: 'software',
    services: ['Content Creation', 'Social Media Management'],
    cover: 'reel-02',
    headline: 'A series of reels that act out common call problems.',
    summary:
      'Voxbee is a software company. We made a series of presenter-led reels about everyday call problems, such as a two-hour hold or a caller switching language.',
    caseStudy: {
      tactics: [
        'Presenter-led reels, each built around one customer frustration.',
        'Bold captions so the point lands with the sound off.',
      ],
      platforms: 'Instagram',
      formats: 'Reels',
      takeaway: 'Starting with the customer’s problem makes the product easy to explain.',
    },
    gallery: [
      { file: 'reel-01', caption: 'On hold for two hours' },
      { file: 'reel-02', caption: 'Speaking in English' },
      { file: 'reel-03', caption: 'Office reel' },
    ],
  },

  // ── Printing ────────────────────────────────────────────────────────────
  {
    slug: 'orange-advertising',
    objective: 'Brand & website',
    client: 'Orange Advertising',
    industry: 'printing',
    services: ['Branding', 'Website Development'],
    featured: true,
    website: 'https://orangedubai.ae/',
    websiteDetails: [
      'Pages for Home, About, Works, Services and Contact.',
      'A Start a Project button on the first screen, on desktop and on mobile.',
      'The studio’s large-format work leads the home page.',
    ],
    cover: 'brand-01',
    headline: 'Brand identity and a website for a large-format print studio.',
    summary:
      'Orange Advertising prints, fabricates and installs large-format work in Dubai. We designed the brand identity across stationery and signage, and built the website with the work on the first screen.',
    caseStudy: {
      tactics: [
        'A brand identity applied to letterheads, business cards and billboards.',
        'A website laid out as home, about, works, services and contact.',
        'A Start a Project button on the first screen, on desktop and on mobile.',
      ],
      platforms: 'Print, signage, website',
      formats: 'Brand identity, responsive web',
      takeaway: 'A visitor can see the work and start a brief from the first screen.',
    },
    gallery: [
      { file: 'brand-01', caption: 'Stationery' },
      { file: 'brand-02', caption: 'Business cards' },
      { file: 'brand-03', caption: 'Billboard' },
      { file: 'web-01', caption: 'Website' },
    ],
  },

  // ── Advertising ─────────────────────────────────────────────────────────
  {
    slug: 'media247',
    objective: 'Social media management',
    client: 'Media247',
    industry: 'advertising',
    services: ['Social Media Management', 'Content Creation', 'Performance Marketing', 'SEO'],
    cover: 'social-01',
    headline: '43.7K views and 12K reach on our parent company’s account.',
    summary:
      'Media247 is our parent company and runs outdoor media across Dubai. We manage its social media, from the strategy and content audits to filming its billboards and presenters.',
    stats: [
      { value: '43.7K', label: 'Views' },
      { value: '12K', label: 'Reach' },
      { value: '5,708', label: 'Engaged audience' },
    ],
    caseStudy: {
      tactics: [
        'A separate strategy for each platform, based on a brand and content audit.',
        'Video of Media247’s billboards and sites, filmed and edited in-house.',
        'Presenter-led reels filmed on location.',
      ],
      results: [
        '43.7K views, up 218.4%.',
        '12K reach, up 916.4%.',
        '384 content interactions and 88 new followers.',
      ],
      platforms: 'Instagram',
      formats: 'Reels, landscape video, posts',
      takeaway: 'Filming the billboards themselves gives an outdoor company something to post every week.',
    },
    socialDetails: [
      '43.7K views, up 218.4%.',
      '12K reach, up 916.4%.',
      '384 content interactions and 88 new followers.',
    ],
    performanceDetails: [
      'Lead and registration volumes tracked in one dashboard for the team.',
      '2.1M impressions across UAE, with a 5.2% engagement rate.',
      'Arabic campaigns cut CPL by 35% while lead volume kept growing.',
    ],
    seoDetails: [
      'Mobile search clicks up 31% and impressions up 29.4% month on month.',
      'Ranks #1 for “media247” and #6 for “outdoor advertising dubai”.',
      'Growing AI search visibility, with ChatGPT citing media247.ae pages.',
    ],
    gallery: [
      { file: 'reel-01', caption: 'Presenter on location' },
      { file: 'reel-02', caption: 'Brand reel' },
      { file: 'film-01', caption: 'District Plaza billboard' },
      { file: 'social-01', caption: 'Account results', service: 'social' },
      { file: 'performance-marketing-01', caption: 'Performance dashboard', service: 'performance' },
      { file: 'seo-1', caption: 'SEO dashboard', service: 'seo' },
    ],
  },
  {
    slug: 'imedia247',
    objective: 'Campaign films',
    client: 'iMedia247',
    industry: 'advertising',
    services: ['Content Creation', 'Website Development'],
    website: 'https://imedia247.ae/',
    featured: true,
    cover: 'film-03',
    headline: 'Films of Cartier, Jetour and District Avenue campaigns on Dubai’s roads.',
    summary:
      'iMedia247 runs outdoor and digital screens across Dubai. We film the campaigns on its sites, so a brand can see how its campaign looks from the road, and we built the website that presents that network.',
    caseStudy: {
      tactics: [
        'Drive-by and aerial footage of each site with the campaign live.',
        'Short landscape edits for social media.',
        'A website that shows the screen network and makes it easy to enquire.',
      ],
      platforms: 'Instagram, website',
      formats: 'Landscape video, responsive web',
      takeaway: 'Advertisers want to see the campaign in place, and these films show it.',
    },
    gallery: [
      { file: 'film-01', caption: 'Cartier, The Signature' },
      { file: 'film-02', caption: 'District Avenue and District Plaza' },
      { file: 'film-03', caption: 'Jetour' },
      { file: 'web-01', caption: 'Desktop and mobile home' },
      { file: 'web-02', caption: 'Locations and assets on mobile' },
      { file: 'web-03', caption: 'Portfolio and contact' },
    ],
  },

  // ── Digital Marketing ───────────────────────────────────────────────────
  {
    slug: 'media247-digital',
    objective: 'Our own reels',
    client: 'Media247 Digital',
    industry: 'digital-marketing',
    services: ['Content Creation', 'Social Media Management'],
    cover: 'reel-01',
    headline: 'Our own reels, made by the team that makes yours.',
    summary:
      'We use our own Instagram to try out formats before we suggest them to clients. These reels are presenter-led and made by the same team that makes client work.',
    caseStudy: {
      tactics: [
        'Presenter-led reels about real client questions.',
        'A content grid planned around the services we sell.',
      ],
      platforms: 'Instagram',
      formats: 'Reels',
      takeaway: 'If a format works on our own account, we know it can work for a client.',
    },
    gallery: [
      { file: 'reel-01', caption: 'The whole company' },
      { file: 'reel-02', caption: 'Instagram walkthrough' },
    ],
  },
];

export const industryLabel = (id) =>
  PORTFOLIO_INDUSTRIES.find((entry) => entry.id === id)?.label || id;
