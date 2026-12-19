import { useEffect, useRef } from 'react';

export type LightboxItem = {
  id: string;
  kind: 'photo' | 'video';
  src: string;
  poster?: string;
  caption: string;
  alt: string;
};

export default function Lightbox({
  items,
  index,
  onClose,
  onNav,
}: {
  items: LightboxItem[];
  index: number;
  onClose: () => void;
  onNav: (next: number) => void;
}) {
  const item = items[index];
  const closeRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNav((index + 1) % items.length);
      if (e.key === 'ArrowLeft') onNav((index - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [index, items.length, onClose, onNav]);

  useEffect(() => {
    if (item?.kind === 'video') {
      const v = videoRef.current;
      if (v) {
        v.currentTime = 0;
        void v.play().catch(() => {});
      }
    }
  }, [item]);

  if (!item) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.kind === 'photo' ? 'Foto' : 'Video'}: ${item.caption}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lightbox__top">
        <span className="lightbox__count">
          {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
        </span>
        <button
          ref={closeRef}
          type="button"
          className="lightbox__btn"
          onClick={onClose}
          aria-label="Cerrar"
        >
          <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
            <path
              d="M5 5l10 10M15 5L5 15"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      <div className="lightbox__stage">
        <button
          type="button"
          className="lightbox__nav lightbox__nav--prev"
          onClick={() => onNav((index - 1 + items.length) % items.length)}
          aria-label="Anterior"
        >
          <svg viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden="true">
            <path
              d="M12.5 4.5L7 10l5.5 5.5"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {item.kind === 'photo' ? (
          <img className="lightbox__media" src={item.src} alt={item.alt} />
        ) : (
          <video
            ref={videoRef}
            className="lightbox__media"
            src={item.src}
            poster={item.poster}
            controls
            loop
            playsInline
          />
        )}

        <button
          type="button"
          className="lightbox__nav lightbox__nav--next"
          onClick={() => onNav((index + 1) % items.length)}
          aria-label="Siguiente"
        >
          <svg viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden="true">
            <path
              d="M7.5 4.5L13 10l-5.5 5.5"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <p className="lightbox__cap">{item.caption}</p>
    </div>
  );
}
