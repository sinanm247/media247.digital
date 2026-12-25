import { useEffect } from 'react';
import Seo from '../Components/Common/Seo/Seo';
import SolutionsHero from '../Components/SolutionsPage/SolutionsHero/SolutionsHero';
import SolutionsList from '../Components/SolutionsPage/SolutionsList/SolutionsList';
import ContactForm from '../Components/ContactPage/ContactForm/ContactForm';
import { useSectionTheme } from '../Context/SectionThemeContext';

const SOLUTIONS_PAGE_THEME = {
  bgStart: '#111111',
  bgEnd: '#111111',
  text: '#ffffff',
  heading: '#ffffff',
};

export default function SolutionsPage() {
  const { setSectionTheme } = useSectionTheme();

  useEffect(() => {
    window.scrollTo(0, 0);
    setSectionTheme(SOLUTIONS_PAGE_THEME);
  }, [setSectionTheme]);

  return (
    <>
      <Seo
        title="Solutions | Media247 Digital"
        description="Pick a goal: online sales, leads, engagement, traffic, awareness, a launch, or premium programmatic media. We build a custom plan with you."
        path="/solutions"
      />
      <main>
        <div className="solutions-pin">
          <SolutionsHero />
          <SolutionsList />
        </div>
        <ContactForm withNav={false} />
      </main>
    </>
  );
}
