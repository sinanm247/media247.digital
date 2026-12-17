// Site media. Client portfolio work lives in assets/Portfolio/<slug>/
// and is resolved by portfolioAssets.js — not from this file.

import banner1 from '../assets/Banners/Banner-1.webp';
import banner2 from '../assets/Banners/Banner-2.webp';
import banner3 from '../assets/Banners/Banner-3.webp';
import bannerWork from '../assets/Banners/Banner-Work.webp';
import bannerFaq from '../assets/Banners/Banner-Faq.webp';
import bannerVideo from '../assets/Banners/Banner-Video.mp4';

import svcContentCreation from '../assets/Services/Content-Creation.webp';
import svcPerformanceMarketing from '../assets/Services/Performance-Marketing.webp';
import svcSocialMedia from '../assets/Services/Social-Media-Managament.webp';
import svcSeo from '../assets/Services/SEO.webp';
import svcWebDev from '../assets/Services/Website-Development.webp';
import svcProgrammatic from '../assets/Services/Programatic-Ads.webp';
import svcGoogleAds from '../assets/Services/Google-Ads.webp';

import client1 from '../assets/Clients/Logo-1.png';
import client2 from '../assets/Clients/Logo-2.png';
import client3 from '../assets/Clients/Logo-3.png';
import client4 from '../assets/Clients/Logo-4.png';
import client5 from '../assets/Clients/Logo-5.png';
import client6 from '../assets/Clients/Logo-6.png';
import client7 from '../assets/Clients/Logo-7.png';
import client8 from '../assets/Clients/Logo-8.png';
import client9 from '../assets/Clients/Logo-9.png';
import client10 from '../assets/Clients/Logo-10.png';
import client11 from '../assets/Clients/Logo-11.png';
import client12 from '../assets/Clients/Logo-12.png';
import client13 from '../assets/Clients/Logo-13.png';
import client14 from '../assets/Clients/Logo-14.png';

import image1 from '../assets/Images/Image-1.webp';
import image2 from '../assets/Images/Image-2.webp';
import image3 from '../assets/Images/Image-3.webp';

import logoMain from '../assets/Logo/M247D-Logo.png';
import logoWhite from '../assets/Logo/M247D-Logo-White.png';

import portfolioAll from '../assets/Misc/Portfolio-All.webp';

export const SITE_ASSETS = {
  // Home hero — Theme-1 Banner-1.webp
  heroBanner: banner1,

  banners: {
    banner1,
    banner2,
    banner3,
    work: bannerWork, // former Theme-2 Banner-2 (Work hero)
    faq: bannerFaq, // former Theme-2 Banner-1 (FAQ showreel)
    video: bannerVideo,
  },

  // Keyed by service id (matches siteContent.js)
  services: {
    'content-creation': svcContentCreation,
    'performance-marketing': svcPerformanceMarketing,
    'social-media-management': svcSocialMedia,
    seo: svcSeo,
    'website-development': svcWebDev,
    'programmatic-ads': svcProgrammatic,
    'google-ads': svcGoogleAds,
  },

  clients: [
    client1, client2, client3, client4,
    client5, client6, client7, client8,
    client9, client10, client11, client12,
    client13, client14,
  ],

  images: {
    image1,
    image2,
    image3,
  },

  logo: {
    main: logoMain,
    white: logoWhite,
  },

  portfolio: {
    all: portfolioAll,
  },
};
