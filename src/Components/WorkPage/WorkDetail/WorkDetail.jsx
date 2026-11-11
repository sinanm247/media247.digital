import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Navbar from '../../Common/Navbar/Navbar';
import { useTheme } from '../../../Context/ThemeContext';
import { THEME_ASSETS } from '../../../Datasets/themeAssets';
import { SITE_CONTENT } from '../../../Datasets/siteContent';
import './WorkDetail.scss';

function uniqueCases(items) {
  const cases = [];
  items.forEach((item) => {
    if (!cases.some((entry) => entry.slug === item.slug)) cases.push(item);
  });
  return cases;
}

export default function WorkDetail() {
  const { slug } = useParams();
  const { theme } = useTheme();
  const items = SITE_CONTENT.portfolio.items;
  const media = THEME_ASSETS[theme].portfolio;
  const group = items.filter((item) => item.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!group.length) return <Navigate to="/work" replace />;

  const item = group[0];
  const study = item.caseStudy;
  const images = group
    .map((entry) => media[entry.media])
    .filter((entry) => entry?.src);
  const cases = uniqueCases(items);
  const index = cases.findIndex((entry) => entry.slug === slug);
  const previous = cases[index - 1];
  const next = cases[index + 1];
  const year = new Date().getFullYear();

  return (
    <article className="work-detail">
      <Navbar variant="on-light" />

      <header className="work-detail__header">
        <Link to="/work" className="work-detail__back">
          All work
        </Link>
        <p className="work-detail__kicker">
          <span>({item.index})</span>
          <span>{item.service}</span>
          <span>{item.industry}</span>
        </p>
        <h1 className="work-detail__title">{item.client}</h1>
        <p className="work-detail__summary">{item.summary}</p>
      </header>

      <div className="work-detail__gallery">
        {images.map((image) => (
          <figure key={image.src} className="work-detail__figure">
            <img src={image.src} alt={`${item.service} for ${item.client}`} />
          </figure>
        ))}
      </div>

      {study && (
        <div className="work-detail__body">
          <section className="work-detail__block">
            <h2>Tactics</h2>
            <ul>
              {study.tactics.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>

          {study.results?.length > 0 && (
            <section className="work-detail__block">
              <h2>Results</h2>
              <ul>
                {study.results.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>
          )}

          <dl className="work-detail__specs">
            <div>
              <dt>Platforms</dt>
              <dd>{study.platforms}</dd>
            </div>
            <div>
              <dt>Formats</dt>
              <dd>{study.formats}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>© {year}</dd>
            </div>
          </dl>

          <p className="work-detail__takeaway">
            <span>Takeaway</span>
            {study.takeaway}
          </p>
        </div>
      )}

      <nav className="work-detail__pager" aria-label="Other work">
        {previous ? (
          <Link to={`/work/${previous.slug}`} className="work-detail__pager-link">
            <span>Previous</span>
            <strong>{previous.client}</strong>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/work/${next.slug}`} className="work-detail__pager-link is-next">
            <span>Next</span>
            <strong>{next.client}</strong>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
