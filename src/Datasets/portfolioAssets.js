import { PORTFOLIO_CLIENTS } from './portfolio';
import SIZES from './portfolioMedia.json';

const FILES = import.meta.glob('../assets/Portfolio/*/*.{webp,png,mp4}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const BY_CLIENT = {};

Object.entries(FILES).forEach(([path, url]) => {
  const [slug, file] = path.split('/').slice(-2);
  const name = file.replace(/\.[^.]+$/, '');
  BY_CLIENT[slug] = BY_CLIENT[slug] || {};
  BY_CLIENT[slug][file.endsWith('.mp4') ? `${name}.mp4` : name] = url;
});

function resolveMedia(slug, file) {
  const files = BY_CLIENT[slug] || {};
  const video = files[`${file}.mp4`];
  if (video) {
    return {
      file,
      type: 'video',
      src: video,
      poster: files[`${file}-poster`],
      orientation: file.startsWith('reel') ? 'portrait' : 'landscape',
    };
  }
  if (files[file]) {
    const [width, height] = SIZES[slug]?.[file] || [1, 1];
    return { file, type: 'image', src: files[file], aspect: width / height, orientation: imageOrientation(width, height) };
  }
  return null;
}

function imageOrientation(width, height) {
  if (height > width * 1.1) return 'portrait';
  if (width > height * 1.1) return 'landscape';
  return 'square';
}

export const PORTFOLIO = PORTFOLIO_CLIENTS.map((client, i) => ({
  ...client,
  index: String(i + 1).padStart(2, '0'),
  logo: BY_CLIENT[client.slug]?.logo || null,
  coverMedia: resolveMedia(client.slug, client.cover),
  gallery: client.gallery
    .map((entry) => {
      const media = resolveMedia(client.slug, entry.file);
      return (
        media && {
          ...media,
          caption: entry.caption,
          framed: Boolean(entry.framed),
          more: Boolean(entry.more),
          service: entry.service || undefined,
        }
      );
    })
    .filter(Boolean),
}));
