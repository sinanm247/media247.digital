import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useSectionTheme } from '../../../Context/SectionThemeContext';
import { SITE_ASSETS } from '../../../Datasets/themeAssets';
import { SITE_CONTENT } from '../../../Datasets/siteContent';
import { industryLabel } from '../../../Datasets/portfolio';
import { PORTFOLIO } from '../../../Datasets/portfolioAssets';
import './HomePortfolio.scss';

const PORTFOLIO_THEME = {
  bgStart: '#ffffff',
  bgEnd:   '#f5f5f5',
  text:    '#1a1a1a',
  heading: '#0a0a0a',
};

const { portfolio } = SITE_CONTENT;

function PortfolioMedia({ item }) {
  const videoRef = useRef(null);
  const media = item.coverMedia;

  useEffect(() => {
    const video = videoRef.current;
    if (!video || media?.type !== 'video') return undefined;
    video.muted = true;
    video.defaultMuted = true;
    video.volume = 0;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.muted = true;
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [media?.src, media?.type]);

  if (!media) return null;

  if (media.type === 'video') {
    return (
      <video
        ref={videoRef}
        className="portfolio-item__media"
        src={media.src}
        poster={media.poster}
        muted
        defaultMuted
        loop
        playsInline
        preload="metadata"
        aria-label={`${item.client} video`}
      />
    );
  }
  return (
    <img
      className="portfolio-item__media"
      src={media.src}
      alt={`${item.client} creative`}
      loading="lazy"
      decoding="async"
    />
  );
}

export default function HomePortfolio() {
  const sectionRef = useRef(null);
  const { setSectionTheme } = useSectionTheme();
  const themePortfolio = SITE_ASSETS.portfolio;

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setSectionTheme(PORTFOLIO_THEME);
      },
      { threshold: 0.2 },
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [setSectionTheme]);

  // Cards glide into the sticky stack instead of stopping dead at the top.
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const STICKY_TOPS = [60, 80, 100, 120, 140, 160, 180];
    const RANGE = 340;

    // 1 at the stick point, matching scroll speed where the glide starts.
    const settle = (distance) => {
      const u = Math.min(1, Math.max(0, distance / RANGE));
      return u * u * (2 - u);
    };

    const onScroll = () => {
      const items = [...section.querySelectorAll('.home-portfolio__item')];
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      items.forEach((item, i) => {
        const card = item.querySelector('.home-portfolio__card');
        if (!card) return;

        const myTop = STICKY_TOPS[i] ?? 60 + i * 20;
        const distance = item.getBoundingClientRect().top - myTop;

        let arrive = 0;
        if (!reduce && distance > 0 && distance < RANGE) {
          arrive = RANGE * settle(distance) - distance;
        }

        let cover = 0;
        if (!reduce) {
          items.slice(i + 1).forEach((next, offset) => {
            const j = i + 1 + offset;
            const nextTop = STICKY_TOPS[j] ?? 60 + j * 20;
            const nextDistance = next.getBoundingClientRect().top - nextTop;
            cover += 1 - settle(Math.max(0, nextDistance));
          });
        }

        const scale = Math.max(0.84, 1 - cover * 0.04);
        const recede = Math.min(cover, 4) * -8;
        card.style.transform = `translate3d(0, ${(arrive + recede).toFixed(2)}px, 0) scale(${scale.toFixed(3)})`;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const portfolioItems = PORTFOLIO
    .filter((item) => item.featured)
    .map((item, i) => ({ ...item, index: String(i + 1).padStart(2, '0') }));

  const portfolioAll = themePortfolio.all;

  return (
    <section
      id="work"
      ref={sectionRef}
      className="home-portfolio"
      aria-labelledby="portfolio-heading"
    >
      {/* ── Section strip ──────────────────────────────────────────────── */}
      <div className="home-portfolio__strip">
        <span className="home-portfolio__strip-index">
          <span className="home-portfolio__strip-dot" aria-hidden="true" />
          ({portfolio.sectionNum})
        </span>
        <span className="home-portfolio__strip-label">(Portfolio)</span>
        <span className="home-portfolio__strip-copy">© {new Date().getFullYear()}</span>
      </div>

      {/* ── Body: sidebar | list | see-all ─────────────────────────────── */}
      <div className="home-portfolio__body">

        {/* Sticky left sidebar */}
        <aside className="home-portfolio__sidebar" aria-label="Portfolio summary">
          <div className="home-portfolio__display" aria-hidden="true">
            <span className="home-portfolio__display-line1">{portfolio.displayLine1}</span>
            <span className="home-portfolio__display-line2">{portfolio.displayLine2}</span>
          </div>
          {portfolio.heading && (
            <h2 className="home-portfolio__heading">{portfolio.heading}</h2>
          )}
          {portfolio.description && (
            <p className="home-portfolio__description">{portfolio.description}</p>
          )}
          <Link to="/work" className="home-portfolio__cta">
            <span className="home-portfolio__cta-text">{portfolio.cta}</span>
            <span className="home-portfolio__cta-arrow" aria-hidden="true">↗</span>
          </Link>
        </aside>

        {/* Portfolio items list */}
        <div className="home-portfolio__list" id="portfolio-heading">
          {portfolioItems.map((item) => (
            <article key={item.slug} className="home-portfolio__item">
              <Link to={`/work/${item.slug}`} className="home-portfolio__card">
                <div className="portfolio-item__media-wrap">
                  <PortfolioMedia item={item} />
                </div>
                <div className="portfolio-item__meta">
                  <span className="portfolio-item__index">{item.index}</span>
                  <div className="portfolio-item__info">
                    <span className="portfolio-item__service">{item.services.join(', ')}</span>
                    <span className="portfolio-item__client">
                      {item.client}
                      <em className="portfolio-item__industry"> — {industryLabel(item.industry)}</em>
                    </span>
                    {item.headline && (
                      <span className="portfolio-item__result">{item.headline}</span>
                    )}
                  </div>
                  <span className="portfolio-item__year">© {new Date().getFullYear()}</span>
                </div>
              </Link>
            </article>
          ))}
        </div>

        {/* See all card */}
        {portfolioAll && (
          <aside className="home-portfolio__see-all" aria-label="View all portfolio work">
            <Link to="/work" className="home-portfolio__see-all-link">
              <div className="home-portfolio__see-all-thumb">
                <img
                  src={portfolioAll}
                  alt=""
                  className="home-portfolio__see-all-img"
                  aria-hidden="true"
                />
              </div>
              <div className="home-portfolio__see-all-label">
                <span>See all</span>
                <strong>({String(PORTFOLIO.length).padStart(2, '0')})</strong>
              </div>
            </Link>
          </aside>
        )}

      </div>
    </section>
  );
}
