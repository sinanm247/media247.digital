import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import './WorkLightbox.scss';

export default function WorkLightbox({ items, index, client, onClose, onChange }) {
  const videoRef = useRef(null);
  const total = items.length;
  const item = items[index];

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => {
      video.muted = true;
      video.play().catch(() => {});
    });
  }, [item?.src]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onChange((index - 1 + total) % total);
      if (event.key === 'ArrowRight') onChange((index + 1) % total);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, total, onClose, onChange]);

  useEffect(() => {
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
    };
  }, []);

  if (!item) return null;

  return createPortal(
    <div
      className="work-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${client} gallery`}
      onClick={onClose}
    >
      <div className="work-lightbox__top" onClick={(event) => event.stopPropagation()}>
        <span className="work-lightbox__count">
          {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
        </span>
        <button type="button" className="work-lightbox__close" onClick={onClose} aria-label="Close">
          Close
        </button>
      </div>

      <figure
        key={item.src}
        className={`work-lightbox__stage is-${item.type}${item.orientation ? ` is-${item.orientation}` : ''}`}
        onClick={(event) => event.stopPropagation()}
      >
        {item.type === 'video' ? (
          <video ref={videoRef} src={item.src} poster={item.poster} controls playsInline />
        ) : (
          <img src={item.src} alt={item.caption || `${client} creative`} />
        )}
        {item.caption && <figcaption>{item.caption}</figcaption>}
      </figure>

      {total > 1 && (
        <>
          <button
            type="button"
            className="work-lightbox__nav is-prev"
            aria-label="Previous"
            onClick={(event) => {
              event.stopPropagation();
              onChange((index - 1 + total) % total);
            }}
          >
            ←
          </button>
          <button
            type="button"
            className="work-lightbox__nav is-next"
            aria-label="Next"
            onClick={(event) => {
              event.stopPropagation();
              onChange((index + 1) % total);
            }}
          >
            →
          </button>
        </>
      )}
    </div>,
    document.body,
  );
}
