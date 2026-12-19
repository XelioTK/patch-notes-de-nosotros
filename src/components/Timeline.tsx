import { useState } from 'react';
import { MILESTONES } from '../content';

export default function Timeline() {
  const [open, setOpen] = useState<Record<string, boolean>>({
    [MILESTONES[0].hash]: true,
  });

  return (
    <section id="git-log" className="section" aria-labelledby="log-title">
      <header className="section__head">
        <span className="section__kicker">02 · git log --oneline --graph</span>
        <h2 className="section__title" id="log-title">
          Changelog de nosotros
        </h2>
        <p className="section__lede">
          Cuatro commits importantes desde el primero. Toca cada tarjeta para ver el diff
          (antes vs. ahora).
        </p>
      </header>

      <ol className="log">
        {MILESTONES.map((m) => {
          const isOpen = !!open[m.hash];
          return (
            <li key={m.hash} className={`log__item ${isOpen ? 'is-open' : ''}`}>
              <button
                type="button"
                className="log__head"
                aria-expanded={isOpen}
                aria-controls={`body-${m.hash}`}
                onClick={() => setOpen((o) => ({ ...o, [m.hash]: !o[m.hash] }))}
              >
                <span className="log__hash">{m.hash}</span>
                <span className="log__title">{m.title}</span>
                <time className="log__date">{m.date}</time>
                <span className="log__chev" aria-hidden="true">
                  <svg viewBox="0 0 16 16" width="16" height="16" fill="none">
                    <path
                      d="M3.5 6l4.5 4.5L12.5 6"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </button>
              <div className="log__body" id={`body-${m.hash}`} hidden={!isOpen}>
                <p className="log__text">{m.body}</p>
                <div className="diff" role="group" aria-label="Antes y ahora">
                  <div className="diff__row diff__row--del">
                    <span className="diff__sign" aria-hidden="true">
                      −
                    </span>
                    <span>{m.before}</span>
                  </div>
                  <div className="diff__row diff__row--add">
                    <span className="diff__sign" aria-hidden="true">
                      +
                    </span>
                    <span>{m.after}</span>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
