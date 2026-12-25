import { useEffect, useId, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { SITE_ASSETS } from '../../../Datasets/themeAssets';
import { NAV_LINKS } from '../../../Datasets/navigation';
import { SOLUTIONS, SOLUTIONS_PAGE } from '../../../Datasets/solutions';
import { enterStyle } from '../Entrance/enterStyle';
import SolutionIcon from '../SolutionIcon/SolutionIcon';
import StartProjectCard from '../StartProjectCard/StartProjectCard';
import SolutionsMenu from './SolutionsMenu';
import './Navbar.scss';

export default function Navbar({ variant = 'default', rightSlot }) {
  const logo = SITE_ASSETS.logo.main;
  const slot = rightSlot === undefined ? <StartProjectCard /> : rightSlot;
  const location = useLocation();
  const drawerId = useId();
  const solutionsId = useId();

  const [openPath, setOpenPath] = useState(null);
  const [solutionsOpen, setSolutionsOpen] = useState(false);

  const open = openPath === location.pathname;
  const isSolutionsActive = location.pathname.startsWith('/solutions');

  const openDrawer = () => setOpenPath(location.pathname);
  const closeDrawer = () => {
    setOpenPath(null);
    setSolutionsOpen(false);
  };
  const toggleDrawer = () => {
    if (open) closeDrawer();
    else openDrawer();
  };

  useEffect(() => {
    if (!open) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpenPath(null);
        setSolutionsOpen(false);
      }
    };

    const onResize = () => {
      if (window.innerWidth > 768) {
        setOpenPath(null);
        setSolutionsOpen(false);
      }
    };

    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const drawer = createPortal(
    <div
      className={`nav-drawer${open ? ' is-open' : ''}`}
      aria-hidden={!open}
      inert={!open}
    >
      <button
        type="button"
        className="nav-drawer__backdrop"
        aria-label="Close navigation menu"
        tabIndex={open ? 0 : -1}
        onClick={closeDrawer}
      />

      <aside
        id={drawerId}
        className="nav-drawer__panel"
        aria-label="Mobile navigation"
      >
        <div className="nav-drawer__head">
          <span className="nav-drawer__kicker">Menu</span>
          <button
            type="button"
            className={`navbar__toggle navbar__toggle--drawer${open ? ' is-open' : ''}`}
            aria-label="Close menu"
            aria-expanded={open}
            aria-controls={drawerId}
            onClick={closeDrawer}
          >
            <span className="navbar__burger" aria-hidden="true">
              <span className="navbar__burger-line" />
              <span className="navbar__burger-line" />
              <span className="navbar__burger-line" />
            </span>
          </button>
        </div>

        <nav className="nav-drawer__nav" aria-label="Mobile primary navigation">
          <ul className="nav-drawer__list">
            {NAV_LINKS.map(({ number, label, path }) => (
              <li key={path} className="nav-drawer__item">
                {label === 'Solutions' ? (
                  <div className={`nav-drawer__group${solutionsOpen ? ' is-open' : ''}`}>
                    <button
                      type="button"
                      className={`nav-drawer__link nav-drawer__link--toggle${isSolutionsActive ? ' is-active' : ''}`}
                      aria-expanded={solutionsOpen}
                      aria-controls={solutionsId}
                      onClick={() => setSolutionsOpen((prev) => !prev)}
                    >
                      <span className="nav-drawer__label">
                        {label}
                        <span className="nav-drawer__num" aria-hidden="true">{number}</span>
                      </span>
                      <span className="nav-drawer__plus" aria-hidden="true" />
                    </button>

                    <div
                      id={solutionsId}
                      className="nav-drawer__sub"
                      inert={!solutionsOpen}
                    >
                      <div className="nav-drawer__sub-inner">
                        {SOLUTIONS.map((item) => (
                          <Link
                            key={item.id}
                            to={`/solutions/${item.slug}`}
                            className="nav-drawer__sub-link"
                            onClick={closeDrawer}
                          >
                            <span className="nav-drawer__sub-icon" aria-hidden="true">
                              <SolutionIcon name={item.icon} />
                            </span>
                            <span className="nav-drawer__sub-title">{item.navTitle}</span>
                          </Link>
                        ))}
                        <Link
                          to="/solutions"
                          className="nav-drawer__sub-all"
                          onClick={closeDrawer}
                        >
                          {SOLUTIONS_PAGE.exploreAll}
                          <span aria-hidden="true"> →</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                ) : (
                  <NavLink
                    to={path}
                    className={({ isActive }) =>
                      `nav-drawer__link${isActive ? ' is-active' : ''}`
                    }
                    end={path === '/'}
                    onClick={closeDrawer}
                  >
                    <span className="nav-drawer__label">
                      {label}
                      <span className="nav-drawer__num" aria-hidden="true">{number}</span>
                    </span>
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>

        {slot && (
          <div className="nav-drawer__footer" onClick={closeDrawer}>
            {slot}
          </div>
        )}
      </aside>
    </div>,
    document.body,
  );

  return (
    <>
      <header
        className={`navbar navbar--${variant} enter-rise`}
        style={enterStyle(300, -100, 1170, 'spring')}
      >
        <div className="navbar__inner enter-rise__in">
          <Link to="/" className="navbar__brand" aria-label="Media247 Digital — Home">
            <img src={logo} alt="" className="navbar__logo" aria-hidden="true" />
          </Link>

          <nav className="navbar__nav" aria-label="Primary navigation">
            <ul className="navbar__list">
              {NAV_LINKS.map(({ number, label, path }, index) => (
                <li key={path}>
                  {label === 'Solutions' ? (
                    <SolutionsMenu index={index} number={number} />
                  ) : (
                    <NavLink
                      to={path}
                      className={({ isActive }) =>
                        `navbar__link enter-rise${isActive ? ' is-active' : ''}`
                      }
                      style={enterStyle(400 + index * 100, -10, 500)}
                      end={path === '/'}
                    >
                      <span className="navbar__label enter-rise__in">
                        {label}
                        <span className="navbar__num" aria-hidden="true">{number}</span>
                      </span>
                    </NavLink>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="navbar__right">
            <div className="navbar__slot">{slot}</div>
            <button
              type="button"
              className={`navbar__toggle${open ? ' is-open' : ''}`}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls={drawerId}
              onClick={toggleDrawer}
            >
              <span className="navbar__burger" aria-hidden="true">
                <span className="navbar__burger-line" />
                <span className="navbar__burger-line" />
                <span className="navbar__burger-line" />
              </span>
            </button>
          </div>
        </div>
      </header>
      {drawer}
    </>
  );
}
