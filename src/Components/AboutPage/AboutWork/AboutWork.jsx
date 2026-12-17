import { Link } from 'react-router-dom';
import AboutStrip from '../AboutStrip/AboutStrip';
import { SITE_CONTENT } from '../../../Datasets/siteContent';
import { industryLabel } from '../../../Datasets/portfolio';
import { PORTFOLIO } from '../../../Datasets/portfolioAssets';
import './AboutWork.scss';

export default function AboutWork() {
  const { sectionNum, label } = SITE_CONTENT.aboutPage.work;

  return (
    <section className="about-work" aria-labelledby="about-work-title">
      <h2 id="about-work-title" className="about-work__sr">
        Selected work
      </h2>
      <AboutStrip index={sectionNum} label={label} />

      <ol className="about-work__list">
        {PORTFOLIO.map((item) => (
          <li key={item.slug} className="about-work__item">
            <Link to={`/work/${item.slug}`} className="about-work__row">
              <span className="about-work__index">{item.index}</span>
              <span className="about-work__client">{item.client}</span>
              <span className="about-work__service">{item.services.join(', ')}</span>
              <span className="about-work__industry">{industryLabel(item.industry)}</span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
