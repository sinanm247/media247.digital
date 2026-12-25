import { Link } from 'react-router-dom';
import { SOLUTIONS } from '../../../Datasets/solutions';
import './SolutionsGrid.scss';

export default function SolutionsGrid() {
  return (
    <ul className="solutions-grid">
      {SOLUTIONS.map((item) => (
        <li key={item.id} className="solutions-grid__item">
          <Link to={`/solutions/${item.slug}`} className="solutions-grid__card">
            {item.cardImage && (
              <img src={item.cardImage} alt="" className="solutions-grid__img" loading="lazy" />
            )}
            <span className="solutions-grid__shade" aria-hidden="true" />
            <span className="solutions-grid__copy">
              <span className="solutions-grid__title">{item.title}</span>
              <span className="solutions-grid__desc">{item.navDescription}</span>
            </span>
            <span className="solutions-grid__arrow" aria-hidden="true">↗</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
