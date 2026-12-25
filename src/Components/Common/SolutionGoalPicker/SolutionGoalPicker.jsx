import { useId } from 'react';
import { Link } from 'react-router-dom';
import SolutionIcon from '../SolutionIcon/SolutionIcon';
import { SOLUTIONS, SOLUTIONS_PAGE } from '../../../Datasets/solutions';
import './SolutionGoalPicker.scss';

export default function SolutionGoalPicker({
  openId,
  onOpen,
  tone = 'dark',
  showPageLink = true,
}) {
  const selectId = useId();
  const {
    pickerLabel,
    pickerPlaceholder,
    planLabel,
    metricsLabel,
    metricsNote,
    viewSolution,
  } = SOLUTIONS_PAGE;

  const openSolution = (id) => {
    onOpen(openId === id ? null : id);
  };

  return (
    <div className={`solution-picker solution-picker--${tone}`}>
      <label className="solution-picker__select-wrap" htmlFor={selectId}>
        <span className="solution-picker__select-label">{pickerLabel}</span>
        <select
          id={selectId}
          className="solution-picker__select"
          value={openId || ''}
          onChange={(event) => onOpen(event.target.value || null)}
        >
          <option value="">{pickerPlaceholder}</option>
          {SOLUTIONS.map((item) => (
            <option key={item.id} value={item.id}>
              {item.title}
            </option>
          ))}
        </select>
      </label>

      <div className="solution-picker__list">
        {SOLUTIONS.map((item) => {
          const isOpen = openId === item.id;
          const panelId = `${item.id}-plan`;

          return (
            <article
              key={item.id}
              className={`solution-picker__card${isOpen ? ' is-open' : ''}`}
            >
              <button
                type="button"
                className="solution-picker__toggle"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => openSolution(item.id)}
              >
                <span className="solution-picker__icon">
                  <SolutionIcon name={item.icon} />
                </span>
                <span className="solution-picker__copy">
                  <span className="solution-picker__title">{item.title}</span>
                  <span className="solution-picker__desc">{item.navDescription}</span>
                </span>
                <span className="solution-picker__chevron" aria-hidden="true" />
              </button>

              <div
                id={panelId}
                className="solution-picker__panel"
                inert={!isOpen}
              >
                <div className="solution-picker__panel-inner">
                  <div className="solution-picker__media">
                    {item.cardImage ? (
                      <img
                        src={item.cardImage}
                        alt={item.title}
                        className="solution-picker__img"
                      />
                    ) : (
                      <div className="solution-picker__placeholder" aria-label={`Image placeholder for ${item.title}`}>
                        <span>Solution image — {item.title}</span>
                      </div>
                    )}
                  </div>

                  <div className="solution-picker__cols">
                    <div>
                      <h3 className="solution-picker__panel-label">{planLabel}</h3>
                      <ol className="solution-picker__plan">
                        {item.samplePlan.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                    </div>
                    <div>
                      <h3 className="solution-picker__panel-label">{metricsLabel}</h3>
                      <ul className="solution-picker__metrics">
                        {item.metrics.map((metric) => (
                          <li key={metric}>{metric}</li>
                        ))}
                      </ul>
                      <p className="solution-picker__note">{metricsNote}</p>
                    </div>
                  </div>
                  {showPageLink && (
                    <Link to={`/solutions/${item.slug}`} className="solution-picker__link">
                      {viewSolution}
                      <span aria-hidden="true"> →</span>
                    </Link>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
