import Seo from '../Components/Common/Seo/Seo';
import HomeHero from '../Components/HomePage/HomeHero/HomeHero';
import HomeAbout from '../Components/HomePage/HomeAbout/HomeAbout';
import HomePortfolio from '../Components/HomePage/HomePortfolio/HomePortfolio';
// Parked: services section stays in the repo, unused for now.
// import HomeServices from '../Components/HomePage/HomeServices/HomeServices';
import HomeSolutions from '../Components/HomePage/HomeSolutions/HomeSolutions';
import HomeCta from '../Components/HomePage/HomeCta/HomeCta';
import HomeStats from '../Components/HomePage/HomeStats/HomeStats';
import ContactForm from '../Components/ContactPage/ContactForm/ContactForm';
import AboutFaq from '../Components/AboutPage/AboutFaq/AboutFaq';
import { SITE_CONTENT } from '../Datasets/siteContent';

export default function HomePage() {
  return (
    <>
      <Seo
        title="Digital Marketing Agency Dubai | Media247 Digital"
        description="Dubai digital marketing agency for SEO, social media, paid media, content and websites. A real number in 60–90 days, or we tell you to walk."
        path="/"
      />
      <main>
        <HomeHero />
        <HomeAbout />
        <HomePortfolio />
        {/* <HomeServices /> */}
        <HomeSolutions />
        <HomeStats />
        <HomeCta />
        <AboutFaq
          curtain="#ffffff"
          sectionNum="05"
          label="Questions"
          items={SITE_CONTENT.homeFaq}
        />
        <ContactForm withNav={false} />
      </main>
    </>
  );
}
