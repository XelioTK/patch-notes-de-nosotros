import { useMemo, useState } from 'react';
import { PHOTOS, VIDEOS } from '../content';
import { usePrefersReducedMotion } from '../lib';
import Lightbox, { type LightboxItem } from './Lightbox';

type Filter = 'todo' | 'nosotros' | 'caos';
const FILTERS: { id: Filter; label: string }[] = [
  { id: 'todo', label: 'todo' },
  { id: 'nosotros', label: 'los dos' },
  { id: 'caos', label: 'caos' },
];

export default function Gallery() {
  const [filter, setFilter] = useState<Filter>('todo');
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const reduced = usePrefersReducedMotion();

  const photos = useMemo(
    () => PHOTOS.filter((p) => filter === 'todo' || p.tag === (filter as typeof p.tag)),
    [filter],
  );
  const videos = useMemo(
    () => VIDEOS.filter((v) => filter === 'todo' || v.tag === filter),
    [filter],
  );

  const items: LightboxItem[] = useMemo(
    () => [
      ...videos.map((v) => ({
        id: v.id,
        kind: 'video' as const,
        src: v.src,
        poster: v.poster,
        caption: v.caption,
        alt: v.caption,
      })),
      ...photos.map((p) => ({
        id: p.id,
        kind: 'photo' as const,
        src: p.src,
        caption: p.caption,
        alt: p.alt,
      })),
    ],
    [photos, videos],
  );

  return (
    <section id="recuerdos" className="section" aria-labelledby="recuerdos-title">
      <header className="section__head">
        <span className="section__kicker">
          assets/recuerdos · {PHOTOS.length} fotos · {VIDEOS.length} clips
        </span>
        <h2 className="section__title" id="recuerdos-title">
          Los archivos del corazón
        </h2>
        <p className="section__lede">
          Primero nosotros (que es lo que importa), después el caos y lo bonito. Toca cualquier
          foto o video para verlo grande.
        </p>
        <div className="chips" role="group" aria-label="Filtrar recuerdos">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              type="button"
              className={`chip ${filter === f.id ? 'is-active' : ''}`}
              aria-pressed={filter === f.id}
              onClick={() => setFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </header>

      {videos.length > 0 && (
        <div className="videos" aria-label="Videos">
          {videos.map((v, i) => (
            <figure key={v.id} className={`vcard ${v.both ? 'vcard--both' : ''}`}>
              <button
                type="button"
                className="vcard__btn"
                onClick={() => setOpenIndex(i)}
                aria-label={`Reproducir video: ${v.caption}`}
              >
                <video
                  className="vcard__video"
                  poster={v.poster}
                  muted
                  loop
                  playsInline
                  preload="none"
                  tabIndex={-1}
                  onPointerEnter={(e) => {
                    if (!reduced) void e.currentTarget.play().catch(() => {});
                  }}
                  onPointerLeave={(e) => {
                    e.currentTarget.pause();
                  }}
                >
                  <source src={v.src} type="video/mp4" />
                </video>
                <span className="vcard__play" aria-hidden="true">
                  <svg viewBox="0 0 20 20" width="14" height="14" fill="currentColor">
                    <path d="M6 3.5l10 6.5-10 6.5z" />
                  </svg>
                </span>
                {v.both && <span className="badge badge--both">los dos</span>}
              </button>
              <figcaption className="vcard__cap">{v.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}

      <div className="masonry">
        {photos.map((p, i) => (
          <figure key={p.id} className={`pcard pcard--${p.tag}`}>
            <button
              type="button"
              className="pcard__btn"
              onClick={() => setOpenIndex(videos.length + i)}
              aria-label={`Ampliar foto: ${p.caption}`}
            >
              <img
                className="pcard__img"
                src={p.src}
                alt={p.alt}
                loading="lazy"
                decoding="async"
              />
              {p.both && <span className="badge badge--both">los dos</span>}
            </button>
            <figcaption className="pcard__cap">{p.caption}</figcaption>
          </figure>
        ))}
      </div>

      {openIndex !== null && (
        <Lightbox
          items={items}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onNav={setOpenIndex}
        />
      )}
    </section>
  );
}
