import { useEffect } from 'react';
import Seo from '../Components/Common/Seo/Seo';
import AboutFaq from '../Components/AboutPage/AboutFaq/AboutFaq';
import ServicesHero from '../Components/ServicesPage/ServicesHero/ServicesHero';
import ServicesList from '../Components/ServicesPage/ServicesList/ServicesList';
import { SITE_CONTENT } from '../Datasets/siteContent';
import { useSectionTheme } from '../Context/SectionThemeContext';

const SERVICES_PAGE_THEME = {
  bgStart: '#111111',
  bgEnd: '#111111',
  text: '#ffffff',
  heading: '#ffffff',
};

export default function ServicesPage() {
  const { setSectionTheme } = useSectionTheme();

  useEffect(() => {
    window.scrollTo(0, 0);
    setSectionTheme(SERVICES_PAGE_THEME);
  }, [setSectionTheme]);

  return (
    <>
      <Seo
        title="Digital Marketing Services Dubai | SEO, Social, Web | Media247"
        description="SEO, social media management, performance marketing, content creation, website design and programmatic ads from one Dubai digital marketing agency."
        path="/services"
      />
      <main>
        <div className="services-pin">
          <ServicesHero />
          <ServicesList />
        </div>
        <AboutFaq curtain="#111111" sectionNum="02" items={SITE_CONTENT.services.faq} />
      </main>
    </>
  );
}
