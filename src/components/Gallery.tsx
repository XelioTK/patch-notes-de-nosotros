import { useMemo, useState } from 'react';
import { PHOTOS, VIDEOS, type GroupId, type Photo, type Video } from '../content';
import { usePrefersReducedMotion } from '../lib';
import Lightbox, { type LightboxItem } from './Lightbox';

type Filter = 'todos' | GroupId;

type Group = {
  id: GroupId;
  label: string;
  blurb: string;
  photos: Photo[];
  videos: Video[];
};

const GROUP_META: { id: GroupId; label: string; blurb: string }[] = [
  {
    id: 'los-dos',
    label: 'Los dos',
    blurb: 'Las que nos tienen a los dos en el mismo cuadro.',
  },
  {
    id: 'amigos',
    label: 'Con amigos',
    blurb: 'Ellos salieron de fondo (o de colados) en la foto.',
  },
  {
    id: 'momentos',
    label: 'Momentos',
    blurb: 'Detalles y regalos que guardamos nosotros.',
  },
  {
    id: 'caos',
    label: 'Caos',
    blurb: 'Risas, caras raras y cero dignidad.',
  },
];

function buildGroups(): Group[] {
  return GROUP_META.map((m) => ({
    ...m,
    photos: PHOTOS.filter((p) => p.group === m.id),
    videos: VIDEOS.filter((v) => v.group === m.id),
  }));
}

const FILTERS: { id: Filter; label: string }[] = [
  { id: 'todos', label: 'todo' },
  ...GROUP_META.map((m) => ({ id: m.id as Filter, label: m.label.toLowerCase() })),
];

export default function Gallery() {
  const [filter, setFilter] = useState<Filter>('todos');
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
          Agrupados por lo que son: primero nosotros dos, luego los compas que se colaron, los
          detalles y al final el caos. Toca cualquier foto o video para verlo grande.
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
        <section key={group.id} className="ggroup" aria-labelledby={`grupo-${group.id}`}>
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
                    {v.both && <span className="badge badge--both">los dos</span>}
                    {v.friends && <span className="badge badge--friends">con amigos</span>}
                  </button>
                  <figcaption className="vcard__cap">{v.caption}</figcaption>
                </figure>
              ))}
            </div>
          )}

          <div className="masonry">
            {group.photos.map((p) => (
              <figure key={p.id} className="pcard">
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
                  {p.friends && <span className="badge badge--friends">con amigos</span>}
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
