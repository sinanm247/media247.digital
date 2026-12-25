import { useEffect, useRef } from 'react';
import Navbar from '../../Common/Navbar/Navbar';
import { enterStyle } from '../../Common/Entrance/enterStyle';
import { SITE_ASSETS } from '../../../Datasets/themeAssets';
import { SOLUTIONS, SOLUTIONS_PAGE } from '../../../Datasets/solutions';
import './SolutionsHero.scss';

const banner = SITE_ASSETS.banners.banner2;

export default function SolutionsHero() {
  const sectionRef = useRef(null);
  const { heroLine1, heroLine2, heroCaption } = SOLUTIONS_PAGE;
  const count = String(SOLUTIONS.length).padStart(2, '0');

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
    <section ref={sectionRef} className="solutions-hero" aria-labelledby="solutions-hero-title">
      <div className="solutions-hero__bg" aria-hidden="true">
        <img src={banner} alt="" className="solutions-hero__bg-img enter-media" />
        <span className="solutions-hero__shade" />
      </div>

      <Navbar variant="hero" />

      <div className="solutions-hero__bottom">
        <h1 id="solutions-hero-title" className="solutions-hero__title">
          <span className="solutions-hero__line enter-rise" style={enterStyle(100, 28, 1050, 'spring')}>
            <span className="enter-rise__in">{heroLine1}</span>
          </span>
          <span className="solutions-hero__line enter-rise" style={enterStyle(200, 28, 1050, 'spring')}>
            <span className="enter-rise__in">
              {heroLine2}
              <sup className="solutions-hero__count">({count})</sup>
            </span>
          </span>
        </h1>
        <p className="solutions-hero__caption enter-rise" style={enterStyle(400, 16, 1050, 'spring')}>
          <span className="enter-rise__in">{heroCaption}</span>
        </p>
      </div>
    </section>
  );
}
