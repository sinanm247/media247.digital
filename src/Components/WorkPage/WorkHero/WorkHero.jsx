import { useEffect, useRef } from 'react';
import Navbar from '../../Common/Navbar/Navbar';
import { enterStyle } from '../../Common/Entrance/enterStyle';
import { SITE_ASSETS } from '../../../Datasets/themeAssets';
import { SITE_CONTENT } from '../../../Datasets/siteContent';
import { PORTFOLIO } from '../../../Datasets/portfolioAssets';
import './WorkHero.scss';

const banner = SITE_ASSETS.banners.work;

export default function WorkHero() {
  const sectionRef = useRef(null);
  const { description } = SITE_CONTENT.portfolio;
  const count = String(PORTFOLIO.length).padStart(2, '0');

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const onScroll = () => {
      const progress = Math.min(window.scrollY / section.offsetHeight, 1);
      section.style.setProperty('--scroll-progress', progress.toFixed(3));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section ref={sectionRef} className="work-hero" aria-labelledby="work-hero-title">
      <div className="work-hero__bg" aria-hidden="true">
        <img src={banner} alt="" className="work-hero__bg-img enter-media" />
        <span className="work-hero__shade" />
      </div>

      <Navbar variant="hero" />

      <div className="work-hero__bottom">
        <h1 id="work-hero-title" className="work-hero__title">
          <span className="work-hero__line enter-rise" style={enterStyle(100, 28, 1050, 'spring')}>
            <span className="enter-rise__in">
              Latest
              <sup className="work-hero__count">({count})</sup>
            </span>
          </span>
          <span className="work-hero__line enter-rise" style={enterStyle(200, 28, 1050, 'spring')}>
            <span className="enter-rise__in">Portfolio</span>
          </span>
        </h1>
        <p className="work-hero__caption enter-rise" style={enterStyle(400, 16, 1050, 'spring')}>
          <span className="enter-rise__in">{description}</span>
        </p>
      </div>
    </section>
  );
}
