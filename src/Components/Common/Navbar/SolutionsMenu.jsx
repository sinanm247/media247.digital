import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import SolutionIcon from '../SolutionIcon/SolutionIcon';
import { enterStyle } from '../Entrance/enterStyle';
import { SOLUTIONS, SOLUTIONS_PAGE } from '../../../Datasets/solutions';
import './SolutionsMenu.scss';

export default function SolutionsMenu({ index, number }) {
  const [openPath, setOpenPath] = useState(null);
  const [panelTop, setPanelTop] = useState(88);
  const wrapRef = useRef(null);
  const closeTimer = useRef(null);
  const menuId = useId();
  const location = useLocation();
  const open = openPath === location.pathname;
  const isActive = location.pathname.startsWith('/solutions');

  const clearCloseTimer = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openMenu = () => {
    clearCloseTimer();
    const rect = wrapRef.current?.getBoundingClientRect();
    if (rect) setPanelTop(Math.round(rect.bottom + 8));
    setOpenPath(location.pathname);
  };

  const closeMenu = () => {
    clearCloseTimer();
    setOpenPath(null);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimer.current = window.setTimeout(() => setOpenPath(null), 140);
  };

  useEffect(() => {
    if (!open) return undefined;

    const close = () => {
      if (closeTimer.current) {
        window.clearTimeout(closeTimer.current);
        closeTimer.current = null;
      }
      setOpenPath(null);
    };
    const onKey = (event) => {
      if (event.key === 'Escape') close();
    };
    const onPointer = (event) => {
      if (wrapRef.current?.contains(event.target)) return;
      if (event.target.closest?.('.solutions-menu__panel')) return;
      close();
    };
    const onMouseOver = (event) => {
      const target = event.target;
      if (wrapRef.current?.contains(target)) return;
      if (target.closest?.('.solutions-menu__panel')) return;
      if (target.closest?.('.navbar__link, .navbar__brand, .start-project')) {
        close();
      }
    };
    const onResize = () => {
      const rect = wrapRef.current?.getBoundingClientRect();
      if (rect) setPanelTop(Math.round(rect.bottom + 8));
    };

    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onPointer);
    document.addEventListener('mouseover', onMouseOver);
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onResize, { passive: true });
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('mouseover', onMouseOver);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onResize);
    };
  }, [open]);

  useEffect(() => () => clearCloseTimer(), []);

  const panel = open
    ? createPortal(
        <div className="solutions-menu__layer">
          <button
            type="button"
            className="solutions-menu__backdrop"
            style={{ top: panelTop }}
            aria-label="Close solutions menu"
            onClick={closeMenu}
          />
          <div
            id={menuId}
            className="solutions-menu__panel"
            style={{ top: panelTop }}
            role="menu"
            aria-label="Solutions"
            onMouseEnter={openMenu}
            onMouseLeave={scheduleClose}
          >
            <div className="solutions-menu__grid">
              {SOLUTIONS.map((item) => (
                <Link
                  key={item.id}
                  to={`/solutions/${item.slug}`}
                  className="solutions-menu__card"
                  role="menuitem"
                  onClick={closeMenu}
                >
                  <span className="solutions-menu__icon">
                    <SolutionIcon name={item.icon} />
                  </span>
                  <span className="solutions-menu__copy">
                    <span className="solutions-menu__title">{item.navTitle}</span>
                    <span className="solutions-menu__desc">{item.navDescription}</span>
                  </span>
                </Link>
              ))}
            </div>
            <Link
              to="/solutions"
              className="solutions-menu__all"
              onClick={closeMenu}
            >
              {SOLUTIONS_PAGE.exploreAll}
              <span aria-hidden="true"> →</span>
            </Link>
          </div>
        </div>,
        document.body,
      )
    : null;

  return (
    <div
      ref={wrapRef}
      className={`solutions-menu${open ? ' is-open' : ''}${isActive ? ' is-active' : ''}`}
      onMouseEnter={openMenu}
      onMouseLeave={scheduleClose}
    >
      <button
        type="button"
        className={`navbar__link solutions-menu__trigger enter-rise${isActive ? ' is-active' : ''}`}
        style={enterStyle(400 + index * 100, -10, 500)}
        aria-expanded={open}
        aria-controls={menuId}
        aria-haspopup="true"
        onClick={() => {
          const canHover = window.matchMedia('(hover: hover)').matches;
          if (canHover) openMenu();
          else if (open) closeMenu();
          else openMenu();
        }}
      >
        <span className="navbar__label enter-rise__in">
          Solutions
          <span className="navbar__num" aria-hidden="true">{number}</span>
          <span className="solutions-menu__caret" aria-hidden="true" />
        </span>
      </button>
      {panel}
    </div>
  );
}
