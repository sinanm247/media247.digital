import { useEffect, useRef, useState } from 'react';
import LineReveal from '../../Common/LineReveal/LineReveal';
import SolutionGoalPicker from '../../Common/SolutionGoalPicker/SolutionGoalPicker';
import { useSectionTheme } from '../../../Context/SectionThemeContext';
import { SOLUTIONS_PAGE } from '../../../Datasets/solutions';
import './HomeSolutions.scss';

const SOLUTIONS_THEME = {
  bgStart: '#0a0a0a',
  bgEnd: '#111111',
  text: '#ffffff',
  heading: '#ffffff',
};

export default function HomeSolutions() {
  const sectionRef = useRef(null);
  const { setSectionTheme } = useSectionTheme();
  const [openId, setOpenId] = useState(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setSectionTheme(SOLUTIONS_THEME);
      },
      { threshold: 0.05 },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [setSectionTheme]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    const onScroll = () => {
      const vh = window.innerHeight;
      const rect = section.getBoundingClientRect();
      const revealProgress = Math.max(0, Math.min(1, (vh - rect.top) / vh));
      section.style.setProperty('--solutions-progress', revealProgress.toFixed(3));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="solutions"
      ref={sectionRef}
      className="home-solutions"
      aria-labelledby="solutions-heading"
    >
      <div className="home-solutions__strip">
        <span className="home-solutions__strip-index">
          <span className="home-solutions__strip-dot" aria-hidden="true" />
          ({SOLUTIONS_PAGE.sectionNum})
        </span>
        <span className="home-solutions__strip-label">(Solutions)</span>
        <span className="home-solutions__strip-copy">© {new Date().getFullYear()}</span>
      </div>

      <div className="home-solutions__intro-wrap">
        <p className="home-solutions__intro" id="solutions-heading">
          <LineReveal indent="38%">
            <span className="home-solutions__intro-bold">{SOLUTIONS_PAGE.introBold} </span>
            <span className="home-solutions__intro-fade">{SOLUTIONS_PAGE.introFade}</span>
          </LineReveal>
        </p>
      </div>

      <div className="home-solutions__picker">
        <SolutionGoalPicker openId={openId} onOpen={setOpenId} tone="dark" />
      </div>
    </section>
  );
}
