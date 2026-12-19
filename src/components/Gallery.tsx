import { useMemo, useState } from 'react';
import { PHOTOS, VIDEOS, type Photo, type Video } from '../content';
import { usePrefersReducedMotion } from '../lib';
import Lightbox, { type LightboxItem } from './Lightbox';

type GroupId = 'todos' | 'los-dos' | 'caos' | 'momentos';

type Group = {
  id: Exclude<GroupId, 'todos'>;
  label: string;
  blurb: string;
  photos: Photo[];
  videos: Video[];
};

function buildGroups(): Group[] {
  const isCaos = (p: { tag: string; both?: boolean }) => p.tag === 'caos' && !p.both;
  const isDos = (p: { both?: boolean }) => !!p.both;
  return [
    {
      id: 'los-dos',
      label: 'Los dos',
      blurb: 'Las que nos tienen a los dos en el mismo cuadro.',
      photos: PHOTOS.filter(isDos),
      videos: VIDEOS.filter(isDos),
    },
    {
      id: 'caos',
      label: 'Caos',
      blurb: 'Risas, caras raras y cero dignidad.',
      photos: PHOTOS.filter(isCaos),
      videos: VIDEOS.filter(isCaos),
    },
    {
      id: 'momentos',
      label: 'Momentos',
      blurb: 'Detalles sueltos que guardamos nosotros.',
      photos: PHOTOS.filter((p) => !isDos(p) && !isCaos(p)),
      videos: VIDEOS.filter((v) => !isDos(v) && !isCaos(v)),
    },
  ];
}

const FILTERS: { id: GroupId; label: string }[] = [
  { id: 'todos', label: 'todo' },
  { id: 'los-dos', label: 'los dos' },
  { id: 'caos', label: 'caos' },
  { id: 'momentos', label: 'momentos' },
];

export default function Gallery() {
  const [filter, setFilter] = useState<GroupId>('todos');
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const reduced = usePrefersReducedMotion();

  const groups = useMemo(buildGroups, []);
  const visible = useMemo(
    () => (filter === 'todos' ? groups : groups.filter((g) => g.id === filter)),
    [groups, filter],
  );

  /** Orden plano igual al que se ve en pantalla (para el lightbox). */
  const { items, indexOf } = useMemo(() => {
    const flat: LightboxItem[] = [];
    const map = new Map<string, number>();
    visible.forEach((g) => {
      g.videos.forEach((v) => {
        map.set(v.id, flat.length);
        flat.push({
          id: v.id,
          kind: 'video',
          src: v.src,
          poster: v.poster,
          caption: v.caption,
          alt: v.caption,
        });
      });
      g.photos.forEach((p) => {
        map.set(p.id, flat.length);
        flat.push({
          id: p.id,
          kind: 'photo',
          src: p.src,
          caption: p.caption,
          alt: p.alt,
        });
      });
    });
    return { items: flat, indexOf: map };
  }, [visible]);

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
          Agrupados por lo que son: primero nosotros dos, después el caos y al final los
          detalles. Toca cualquier foto o video para verlo grande.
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

      {visible.map((group) => (
        <section
          key={group.id}
          className="ggroup"
          aria-labelledby={`grupo-${group.id}`}
        >
          <header className="ggroup__head">
            <h3 className="ggroup__title" id={`grupo-${group.id}`}>
              {group.label}
              <span className="ggroup__count">
                {group.videos.length + group.photos.length}
              </span>
            </h3>
            <p className="ggroup__blurb">{group.blurb}</p>
          </header>

          {group.videos.length > 0 && (
            <div className="videos" aria-label={`Videos · ${group.label}`}>
              {group.videos.map((v) => (
                <figure key={v.id} className={`vcard ${v.both ? 'vcard--both' : ''}`}>
                  <button
                    type="button"
                    className="vcard__btn"
                    onClick={() => setOpenIndex(indexOf.get(v.id) ?? 0)}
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
                  </button>
                  <figcaption className="vcard__cap">{v.caption}</figcaption>
                </figure>
              ))}
            </div>
          )}

          <div className="masonry">
            {group.photos.map((p) => (
              <figure key={p.id} className={`pcard pcard--${p.tag}`}>
                <button
                  type="button"
                  className="pcard__btn"
                  onClick={() => setOpenIndex(indexOf.get(p.id) ?? 0)}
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
        </section>
      ))}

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
