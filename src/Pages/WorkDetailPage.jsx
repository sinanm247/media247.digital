import { useEffect } from 'react';
import Seo from '../Components/Common/Seo/Seo';
import WorkDetail from '../Components/WorkPage/WorkDetail/WorkDetail';
import { useSectionTheme } from '../Context/SectionThemeContext';
import { industryLabel } from '../Datasets/portfolio';
import { PORTFOLIO } from '../Datasets/portfolioAssets';
import { useParams } from 'react-router-dom';

const WORK_DETAIL_THEME = {
  bgStart: '#ffffff',
  bgEnd: '#f5f5f5',
  text: '#1a1a1a',
  heading: '#0a0a0a',
};

export default function WorkDetailPage() {
  const { setSectionTheme } = useSectionTheme();
  const { slug } = useParams();
  const item = PORTFOLIO.find((entry) => entry.slug === slug);

  useEffect(() => {
    setSectionTheme(WORK_DETAIL_THEME);
  }, [setSectionTheme]);

  const title = item
    ? `${item.client} | ${industryLabel(item.industry)} | Media247 Digital`
    : 'Work | Media247 Digital';
  const description = item?.summary || 'Selected work from Media247 Digital.';

  return (
    <>
      <Seo title={title} description={description} path={item ? `/work/${item.slug}` : '/work'} />
      <main>
        <WorkDetail key={slug} />
      </main>
    </>
  );
}
