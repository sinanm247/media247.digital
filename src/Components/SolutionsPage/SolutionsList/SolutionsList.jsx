import { useRef } from 'react';
import AboutStrip from '../../AboutPage/AboutStrip/AboutStrip';
import LineReveal from '../../Common/LineReveal/LineReveal';
import SolutionsGrid from '../SolutionsGrid/SolutionsGrid';
import { useInclineReveal } from '../../../Hooks/useInclineReveal';
import { SOLUTIONS_PAGE } from '../../../Datasets/solutions';
import './SolutionsList.scss';

export default function SolutionsList() {
  const sectionRef = useRef(null);
  const { pageIntroBold, pageIntroFade } = SOLUTIONS_PAGE;
  useInclineReveal(sectionRef);

  return (
    <section ref={sectionRef} className="solutions-list" aria-labelledby="solutions-list-heading">
      <AboutStrip index="01" label="Solutions" />

      <div className="solutions-list__lead">
        <h2 id="solutions-list-heading" className="solutions-list__statement">
          <LineReveal indent="27%">
            <span>{pageIntroBold} </span>
            <span className="is-fade">{pageIntroFade}</span>
          </LineReveal>
        </h2>
      </div>

      <div className="solutions-list__picker">
        <SolutionsGrid />
      </div>
    </section>
  );
}
