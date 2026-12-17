import { useEffect, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Navbar from '../../Common/Navbar/Navbar';
import WorkCard from '../WorkCard/WorkCard';
import WorkLightbox from '../WorkLightbox/WorkLightbox';
import { industryLabel } from '../../../Datasets/portfolio';
import { PORTFOLIO } from '../../../Datasets/portfolioAssets';
import phoneFrame from '../../../assets/Common/Phone-Frame-New.png';
import './WorkDetail.scss';

function InlineVideo({ media, className }) {
  const ref = useRef(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return undefined;
    video.muted = true;
    video.defaultMuted = true;
    video.volume = 0;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.muted = true;
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.6 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [media.src]);

  return (
    <video
      ref={ref}
      className={className}
      src={media.src}
      poster={media.poster}
      muted
      defaultMuted
      loop
      playsInline
      preload="none"
    />
  );
}

function MediaButton({ media, client, onOpen }) {
  const label = media.caption || (media.type === 'video' ? 'video' : 'creative');
  return (
    <button type="button" onClick={onOpen} aria-label={`${media.type === 'video' ? 'Play' : 'Open'} ${label}`}>
      {media.type === 'video' ? (
        <>
          <InlineVideo media={media} className={`work-detail__video is-${media.orientation}`} />
          <span className="work-detail__sound" aria-hidden="true">Watch with sound</span>
        </>
      ) : (
        <img src={media.src} alt={media.caption || `${client} creative`} loading="lazy" decoding="async" />
      )}
    </button>
  );
}

function Device({ media, client, onOpen, caption = false }) {
  const phoneSized =
    media.framed ||
    (media.orientation === 'portrait' && (media.type === 'video' || media.aspect < 0.65));

  return (
    <figure className={phoneSized ? 'work-detail__phone' : `work-detail__shot is-${media.orientation}`}>
      {phoneSized ? (
        <div className={`work-detail__phone-body${media.framed ? ' is-preframed' : ''}`}>
          <MediaButton media={media} client={client} onOpen={onOpen} />
          {!media.framed && (
            <img className="work-detail__phone-frame" src={phoneFrame} alt="" aria-hidden="true" />
          )}
        </div>
      ) : (
        <MediaButton media={media} client={client} onOpen={onOpen} />
      )}
      {caption && media.caption && <figcaption>{media.caption}</figcaption>}
    </figure>
  );
}

function serviceOf(media) {
  if (media.service) return media.service;
  const file = media.file || '';
  if (file.startsWith('web-')) return 'web';
  if (file.startsWith('brand-')) return 'brand';
  if (file.startsWith('social-')) return 'social';
  if (file.startsWith('performance-')) return 'performance';
  if (file.startsWith('seo-')) return 'seo';
  if (file.startsWith('search-')) return 'search';
  if (file.startsWith('shoot-')) return 'content';
  return 'ads';
}

const SERVICE_SECTIONS = [
  { key: 'social', title: 'Social media management', layout: 'detail' },
  { key: 'performance', title: 'Performance marketing', layout: 'detail' },
  { key: 'seo', title: 'SEO', layout: 'detail' },
  { key: 'search', title: 'Search ads', layout: 'detail' },
  { key: 'content', title: 'Content creation', layout: 'detail' },
  { key: 'web', title: 'Website', layout: 'grid' },
  { key: 'brand', title: 'Branding', layout: 'grid' },
];

function siteLabel(url) {
  try {
    return new URL(url).host.replace(/^www\./, '');
  } catch {
    return url;
  }
}

function Points({ items }) {
  return (
    <ul>
      {items.map((point) => (
        <li key={point}>{point}</li>
      ))}
    </ul>
  );
}

export default function WorkDetail() {
  const { slug } = useParams();
  const [open, setOpen] = useState(null);
  const index = PORTFOLIO.findIndex((entry) => entry.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (index < 0) return <Navigate to="/work" replace />;

  const item = PORTFOLIO[index];
  const study = item.caseStudy;
  const industry = industryLabel(item.industry);
  const sameIndustry = PORTFOLIO.filter((entry) => entry.industry === item.industry && entry.slug !== slug);
  const related = (sameIndustry.length ? sameIndustry : PORTFOLIO.filter((entry) => entry.featured && entry.slug !== slug)).slice(0, 3);
  const previous = PORTFOLIO[index - 1];
  const next = PORTFOLIO[index + 1];
  const ads = item.gallery.filter((media) => serviceOf(media) === 'ads');
  const primary = ads.filter((media) => !media.more);
  const featured = primary.slice(0, 3);
  const moreItems = [...primary.slice(3), ...ads.filter((media) => media.more)];
  const detailNotes = {
    web: item.websiteDetails?.length
      ? item.websiteDetails
      : ['A custom website built for this client.', 'Designed to match the brand and the work shown here.'],
    social: item.socialDetails?.length ? item.socialDetails : ['Social media management for this account.'],
    performance: item.performanceDetails?.length
      ? item.performanceDetails
      : ['Performance marketing tracked for this client.'],
    seo: item.seoDetails?.length ? item.seoDetails : ['Ongoing SEO for this client’s site.'],
    search: item.searchDetails?.length ? item.searchDetails : ['Search ads set up for this client.'],
    content: item.contentDetails?.length ? item.contentDetails : ['Content produced for this client.'],
  };
  const extraSections = [
    { key: 'more', title: 'More creatives', items: moreItems, layout: 'reel' },
    ...SERVICE_SECTIONS.map((section) => ({
      ...section,
      items: item.gallery.filter((media) => serviceOf(media) === section.key),
    })),
  ].filter((section) => section.items.length);
  const viewer = [...featured, ...extraSections.flatMap((section) => section.items)];
  const viewerIndex = (media) => viewer.indexOf(media);
  const columns = study
    ? [
        { title: 'Tactics', body: <Points items={study.tactics} /> },
        study.results?.length
          ? { title: 'Results', body: <Points items={study.results} /> }
          : { title: 'Deliverables', body: <Points items={item.gallery.map((media) => media.caption).filter(Boolean)} /> },
        { title: 'Key takeaway', body: <p className="work-detail__quote">{study.takeaway}</p> },
      ]
    : [];

  return (
    <article className="work-detail">
      <Navbar variant="on-light" />

      <header className="work-detail__header">
        <div className="work-detail__intro">
          <Link to="/work" className="work-detail__back">
            All work
          </Link>
          <p className="work-detail__kicker">
            <span>({item.index})</span>
            <Link to={`/work?industry=${item.industry}`}>{industry}</Link>
          </p>
          <h1 className="work-detail__title">{item.client}</h1>
          <p className="work-detail__summary">{item.summary}</p>
          <ul className="work-detail__services" aria-label="Services">
            {item.services.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </div>

        <div className="work-detail__brand">
          {item.logo ? (
            <img src={item.logo} alt={`${item.client} logo`} />
          ) : (
            <span>{item.client}</span>
          )}
        </div>
      </header>

      {item.stats?.length > 0 && (
        <dl className="work-detail__stats">
          {item.stats.map((stat) => (
            <div key={stat.label} className="work-detail__stat">
              <dd>{stat.value}</dd>
              <dt>{stat.label}</dt>
            </div>
          ))}
        </dl>
      )}

      {study && (
        <section className="work-detail__case" aria-labelledby="work-detail-objective">
          <div className="work-detail__case-head">
            <div>
              <p className="work-detail__label">The campaign</p>
              <h2 id="work-detail-objective" className="work-detail__objective">
                {item.objective || item.client}
              </h2>
            </div>
            <dl className="work-detail__case-meta">
              <div>
                <dt>Platforms</dt>
                <dd>{study.platforms}</dd>
              </div>
              <div>
                <dt>Ad formats</dt>
                <dd>{study.formats}</dd>
              </div>
            </dl>
          </div>

          {featured.length > 0 && (
            <div className="work-detail__showreel">
              <div className="work-detail__showreel-track">
                {featured.map((media) => (
                  <Device key={media.src} media={media} client={item.client} onOpen={() => setOpen(viewerIndex(media))} caption />
                ))}
              </div>
            </div>
          )}

          <div className="work-detail__columns">
            {columns.map((column, i) => (
              <section key={column.title} className="work-detail__column">
                <span className="work-detail__step">{String(i + 1).padStart(2, '0')}</span>
                <h3>{column.title}</h3>
                {column.body}
              </section>
            ))}
          </div>
        </section>
      )}

      {extraSections.map((section) => {
        const detailCompact = (section.layout === 'detail' || section.key === 'web') && section.items.length === 1;
        const flipIndex = detailCompact
          ? extraSections.filter((entry) => (entry.layout === 'detail' || entry.key === 'web') && entry.items.length === 1).indexOf(section)
          : -1;
        const flipped = flipIndex > 0 && flipIndex % 2 === 1;

        return (
          <section key={section.key} className="work-detail__extra" aria-labelledby={`work-detail-${section.key}`}>
            <div className="work-detail__extra-head">
              <h2 id={`work-detail-${section.key}`} className="work-detail__extra-title">
                {section.title} <sup>{String(section.items.length).padStart(2, '0')}</sup>
              </h2>
              {section.key === 'web' && item.website && (
                <a href={item.website} target="_blank" rel="noopener noreferrer" className="work-detail__site-link">
                  Visit {siteLabel(item.website)}
                </a>
              )}
            </div>
            {section.layout === 'reel' ? (
              <div className="work-detail__showreel">
                <div className="work-detail__showreel-track">
                  {section.items.map((media) => (
                    <Device key={media.src} media={media} client={item.client} onOpen={() => setOpen(viewerIndex(media))} caption />
                  ))}
                </div>
              </div>
            ) : detailCompact ? (
              <div className={`work-detail__website-compact${flipped ? ' is-flipped' : ''}${
                section.items[0].framed || section.items[0].orientation === 'portrait' ? ' is-phone' : ''
              }`}>
                {section.items[0].framed || section.items[0].orientation === 'portrait' ? (
                  <Device
                    media={section.items[0]}
                    client={item.client}
                    onOpen={() => setOpen(viewerIndex(section.items[0]))}
                    caption
                  />
                ) : (
                  <figure className="work-detail__screen">
                    <MediaButton media={section.items[0]} client={item.client} onOpen={() => setOpen(viewerIndex(section.items[0]))} />
                    {section.items[0].caption && <figcaption>{section.items[0].caption}</figcaption>}
                  </figure>
                )}
                <aside className="work-detail__website-note">
                  {(detailNotes[section.key] || []).map((point) => (
                    <p key={point}>{point}</p>
                  ))}
                  {section.key === 'web' && item.website && (
                    <a href={item.website} target="_blank" rel="noopener noreferrer" className="work-detail__site-link">
                      Visit {siteLabel(item.website)}
                    </a>
                  )}
                </aside>
              </div>
            ) : (
              <div className={`work-detail__screens${section.items.length === 1 ? ' is-single' : ''}`}>
                {section.items.map((media) => (
                  <figure key={media.src} className="work-detail__screen">
                    <MediaButton media={media} client={item.client} onOpen={() => setOpen(viewerIndex(media))} />
                    {media.caption && <figcaption>{media.caption}</figcaption>}
                  </figure>
                ))}
              </div>
            )}
          </section>
        );
      })}

      {related.length > 0 && (
        <section className="work-detail__related" aria-labelledby="work-detail-related">
          <div className="work-detail__related-head">
            <h2 id="work-detail-related">{sameIndustry.length ? `More ${industry} work` : 'More work'}</h2>
            {sameIndustry.length > 0 && (
              <Link to={`/work?industry=${item.industry}`}>View all ({String(sameIndustry.length + 1).padStart(2, '0')})</Link>
            )}
          </div>
          <div className="work-detail__related-grid">
            {related.map((entry) => (
              <WorkCard key={entry.slug} item={entry} />
            ))}
          </div>
        </section>
      )}

      <nav className="work-detail__pager" aria-label="Other work">
        {previous ? (
          <Link to={`/work/${previous.slug}`} className="work-detail__pager-link">
            <span>Previous</span>
            <strong>{previous.client}</strong>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link to={`/work/${next.slug}`} className="work-detail__pager-link is-next">
            <span>Next</span>
            <strong>{next.client}</strong>
          </Link>
        ) : (
          <span />
        )}
      </nav>

      {open !== null && (
        <WorkLightbox
          items={viewer}
          index={open}
          client={item.client}
          onClose={() => setOpen(null)}
          onChange={setOpen}
        />
      )}
    </article>
  );
}
