import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { industryLabel } from '../../../Datasets/portfolio';
import './WorkCard.scss';

function CardFrame({ media, client, videoRef }) {
  if (!media) return null;

  if (media.type === 'video') {
    return (
      <video
        ref={videoRef}
        className={`work-card__video is-${media.orientation}`}
        src={media.src}
        poster={media.poster}
        muted
        defaultMuted
        loop
        playsInline
        preload="none"
        aria-label={`${client} video`}
      />
    );
  }

  return (
    <img
      className="work-card__image"
      src={media.src}
      alt={`${client} creative`}
      loading="lazy"
      decoding="async"
    />
  );
}

export default function WorkCard({ item }) {
  const videoRef = useRef(null);
  const media = item.coverMedia;
  const still = media?.type === 'video' ? media.poster : media?.src;

  const play = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    video.defaultMuted = true;
    video.volume = 0;
    video.play().catch(() => {});
  };

  const stop = () => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    video.currentTime = 0;
  };

  return (
    <article className="work-card">
      <Link
        to={`/work/${item.slug}`}
        className="work-card__link"
        onMouseEnter={play}
        onMouseLeave={stop}
        onFocus={play}
        onBlur={stop}
      >
        <div className="work-card__well">
          {still && (
            <img className="work-card__blur" src={still} alt="" aria-hidden="true" loading="lazy" />
          )}
          <div className="work-card__frame">
            <CardFrame media={media} client={item.client} videoRef={videoRef} />
          </div>
          {item.logo && (
            <span className="work-card__logo">
              <img src={item.logo} alt={`${item.client} logo`} loading="lazy" />
            </span>
          )}
          {media?.type === 'video' && <span className="work-card__play" aria-hidden="true" />}
        </div>

        <div className="work-card__meta">
          <span className="work-card__index">({item.index})</span>
          <div className="work-card__copy">
            <span className="work-card__name">{item.client}</span>
            <span className="work-card__tags">
              {industryLabel(item.industry)} · {item.services.join(', ')}
            </span>
            <span className="work-card__result">{item.headline}</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
