import { useRef } from 'react';
import { Link } from 'react-router-dom';
import AboutStrip from '../../AboutPage/AboutStrip/AboutStrip';
import LineReveal from '../../Common/LineReveal/LineReveal';
import { useInclineReveal } from '../../../Hooks/useInclineReveal';
import { useTheme } from '../../../Context/ThemeContext';
import { THEME_ASSETS } from '../../../Datasets/themeAssets';
import { SITE_CONTENT } from '../../../Datasets/siteContent';
import './WorkGrid.scss';

function CardMedia({ item }) {
  if (item.type === 'video') {
    return (
      <>
        <video className="work-card__blur" src={item.src} autoPlay muted loop playsInline aria-hidden="true" />
        <video className="work-card__frame" src={item.src} autoPlay muted loop playsInline />
      </>
    );
  }

  return (
    <>
      <img className="work-card__blur" src={item.src} alt="" aria-hidden="true" />
      <img className="work-card__frame" src={item.src} alt="" />
    </>
  );
}

export default function WorkGrid() {
  const sectionRef = useRef(null);
  const { theme } = useTheme();
  const media = THEME_ASSETS[theme].portfolio;
  const { items, pageIndex, pageLabel, statementBold, statementFade } = SITE_CONTENT.portfolio;
  const year = new Date().getFullYear();
  useInclineReveal(sectionRef);

  const cards = items.map((item) => ({
    ...item,
    ...(media[item.media] || {}),
  }));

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
      <div className="work-grid__list">
        {cards.map((item) => (
          <article key={item.id} className="work-card">
            <Link to={`/work/${item.slug}`} className="work-card__link">
              <div className="work-card__well">
                <CardMedia item={item} />
              </div>
              <div className="work-card__meta">
                <span className="work-card__index">({item.index})</span>
                <p className="work-card__copy">
                  <span className="work-card__name">{item.client}</span>
                  <span className="work-card__service">{item.service}</span>
                </p>
                <span className="work-card__year">© {year}</span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
