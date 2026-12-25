import { useEffect } from 'react';
import { Navigate, useParams } from 'react-router-dom';
import Seo from '../Components/Common/Seo/Seo';
import SolutionDetail from '../Components/SolutionsPage/SolutionDetail/SolutionDetail';
import ContactForm from '../Components/ContactPage/ContactForm/ContactForm';
import { getSolutionBySlug } from '../Datasets/solutions';
import { useSectionTheme } from '../Context/SectionThemeContext';

const SOLUTION_PAGE_THEME = {
  bgStart: '#111111',
  bgEnd: '#111111',
  text: '#ffffff',
  heading: '#ffffff',
};

export default function SolutionDetailPage() {
  const { slug } = useParams();
  const solution = getSolutionBySlug(slug);
  const { setSectionTheme } = useSectionTheme();

  useEffect(() => {
    window.scrollTo(0, 0);
    setSectionTheme(SOLUTION_PAGE_THEME);
  }, [setSectionTheme, slug]);

  if (!solution) {
    return <Navigate to="/solutions" replace />;
  }

  return (
    <>
      <Seo
        title={solution.seoTitle || `${solution.title} | Media247 Digital`}
        description={solution.seoDescription || solution.description}
        path={`/solutions/${solution.slug}`}
      />
      <main>
        <SolutionDetail solution={solution} />
        <div id="solution-contact">
          <ContactForm key={solution.slug} withNav={false} defaultCategory={solution.title} />
        </div>
      </main>
    </>
  );
}
