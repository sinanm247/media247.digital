import { useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import AboutStrip from '../../AboutPage/AboutStrip/AboutStrip';
import LineReveal from '../../Common/LineReveal/LineReveal';
import WorkCard from '../WorkCard/WorkCard';
import { useInclineReveal } from '../../../Hooks/useInclineReveal';
import { SITE_CONTENT } from '../../../Datasets/siteContent';
import { PORTFOLIO_INDUSTRIES } from '../../../Datasets/portfolio';
import { PORTFOLIO } from '../../../Datasets/portfolioAssets';
import './WorkGrid.scss';

const TABS = [
  { id: 'all', label: 'All', count: PORTFOLIO.length },
  ...PORTFOLIO_INDUSTRIES.map((industry) => ({
    ...industry,
    count: PORTFOLIO.filter((item) => item.industry === industry.id).length,
  })).filter((tab) => tab.count > 0),
];

export default function WorkGrid() {
  const sectionRef = useRef(null);
  const listRef = useRef(null);
  const [params, setParams] = useSearchParams();
  const { pageIndex, pageLabel, statementBold, statementFade } = SITE_CONTENT.portfolio;
  useInclineReveal(sectionRef);

  const requested = params.get('industry');
  const active = TABS.some((tab) => tab.id === requested) ? requested : 'all';
  const cards = active === 'all' ? PORTFOLIO : PORTFOLIO.filter((item) => item.industry === active);

  const select = (id) => {
    setParams(id === 'all' ? {} : { industry: id }, { replace: true, preventScrollReset: true });
    const list = listRef.current;
    if (list && list.getBoundingClientRect().top < 0) {
      list.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section ref={sectionRef} className="work-grid" aria-labelledby="work-grid-title">
      <AboutStrip index={pageIndex} label={pageLabel} />
      <div className="work-grid__lead">
        <h2 id="work-grid-title" className="work-grid__statement">
          <LineReveal indent="27%">
            <span>{statementBold} </span>
            <span className="is-fade">{statementFade}</span>
          </LineReveal>
        </h2>
      </div>

      <div ref={listRef} className="work-grid__filters" role="tablist" aria-label="Filter work by industry">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active === tab.id}
            className={`work-grid__tab${active === tab.id ? ' is-active' : ''}`}
            onClick={() => select(tab.id)}
          >
            {tab.label}
            <sup>{String(tab.count).padStart(2, '0')}</sup>
          </button>
        ))}
      </div>

      <div key={active} className="work-grid__list" role="tabpanel">
        {cards.map((item) => (
          <WorkCard key={item.slug} item={item} />
        ))}
      </div>
    </section>
  );
}
