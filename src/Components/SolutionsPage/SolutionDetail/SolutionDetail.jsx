import { Link } from 'react-router-dom';
import Navbar from '../../Common/Navbar/Navbar';
import SolutionIcon from '../../Common/SolutionIcon/SolutionIcon';
import { enterStyle } from '../../Common/Entrance/enterStyle';
import { SOLUTIONS, SOLUTIONS_PAGE } from '../../../Datasets/solutions';
import './SolutionDetail.scss';

export default function SolutionDetail({ solution }) {
  const { planLabel, metricsLabel, metricsNote, secondaryCta } = SOLUTIONS_PAGE;

  return (
    <section className="solution-detail" aria-labelledby="solution-detail-title">
      <Navbar variant="hero" />

      <div className="solution-detail__inner">
        <p className="solution-detail__kicker enter-rise" style={enterStyle(80, 12, 500)}>
          <span className="enter-rise__in">
            <Link to="/solutions">Solutions</Link>
            <span aria-hidden="true"> / </span>
            {solution.index}
          </span>
        </p>

        <div className="solution-detail__head enter-rise" style={enterStyle(140, 16, 700, 'spring')}>
          <span className="solution-detail__icon enter-rise__in">
            <SolutionIcon name={solution.icon} />
          </span>
          <h1 id="solution-detail-title" className="solution-detail__title enter-rise__in">
            {solution.headline}
          </h1>
        </div>

        <p className="solution-detail__desc enter-rise" style={enterStyle(220, 16, 700, 'spring')}>
          <span className="enter-rise__in">{solution.description}</span>
        </p>

        <div className="solution-detail__actions enter-rise" style={enterStyle(260, 14, 650, 'spring')}>
          <div className="solution-detail__actions-in enter-rise__in">
            <a href="#solution-contact" className="solution-detail__btn solution-detail__btn--primary">
              {solution.ctaLabel}
            </a>
            <Link to="/work" className="solution-detail__btn solution-detail__btn--ghost">
              {secondaryCta}
              <span aria-hidden="true"> →</span>
            </Link>
          </div>
        </div>

        <div className="solution-detail__media enter-rise" style={enterStyle(300, 16, 700, 'spring')}>
          <div className="solution-detail__media-in enter-rise__in">
            {solution.detailImage ? (
              <img
                src={solution.detailImage}
                alt={solution.title}
                className="solution-detail__img"
              />
            ) : (
              <div className="solution-detail__placeholder" aria-label={`Image placeholder for ${solution.title}`}>
                <span>Detail image — {solution.title}</span>
              </div>
            )}
          </div>
        </div>

        {solution.highlights?.length > 0 && (
          <div className="solution-detail__highlights">
            {solution.highlights.map((block) => (
              <article key={block.title} className="solution-detail__highlight">
                <h2 className="solution-detail__highlight-title">{block.title}</h2>
                <p className="solution-detail__highlight-body">{block.body}</p>
              </article>
            ))}
          </div>
        )}

        <div className="solution-detail__plan enter-rise" style={enterStyle(340, 16, 700, 'spring')}>
          <div className="enter-rise__in solution-detail__cols">
            <div>
              <h2 className="solution-detail__label">{planLabel}</h2>
              <ol className="solution-detail__steps">
                {solution.samplePlan.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
            <div>
              <h2 className="solution-detail__label">{metricsLabel}</h2>
              <ul className="solution-detail__metrics">
                {solution.metrics.map((metric) => (
                  <li key={metric}>{metric}</li>
                ))}
              </ul>
              <p className="solution-detail__note">{metricsNote}</p>
            </div>
          </div>
        </div>

        <nav className="solution-detail__others" aria-label="Other solutions">
          {SOLUTIONS.filter((item) => item.id !== solution.id).map((item) => (
            <Link key={item.id} to={`/solutions/${item.slug}`} className="solution-detail__other">
              {item.title}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
