import { useState } from 'react';
import { PLAN, SITE } from '../content';
import { buildIcs } from '../lib';

export default function Deploy() {
  const [confirmed, setConfirmed] = useState(false);

  const download = () => {
    const ics = buildIcs({
      title: `${SITE.codename}: ${PLAN.title}`,
      description: PLAN.detail,
      location: PLAN.place,
      datetime: PLAN.datetime,
      durationMinutes: PLAN.durationMinutes,
    });
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = PLAN.icsFileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="deploy" className="section" aria-labelledby="deploy-title">
      <header className="section__head">
        <span className="section__kicker">04 · deploy()</span>
        <h2 className="section__title" id="deploy-title">
          Cita real: fuera del código
        </h2>
        <p className="section__lede">
          Lo digital ya está hecho. Lo importante se confirma en persona.
        </p>
      </header>

      <div className={`deploy ${confirmed ? 'is-confirmed' : ''}`}>
        <div className="deploy__plan">
          <span className="deploy__status">
            {confirmed ? '● deploy exitoso' : '○ pendiente de confirmar'}
          </span>
          <h3 className="deploy__name">{PLAN.title}</h3>
          <p className="deploy__detail">{PLAN.detail}</p>
        </div>

        {!confirmed ? (
          <button
            type="button"
            className="btn btn--primary btn--big"
            onClick={() => setConfirmed(true)}
          >
            <span className="btn__brace">confirmar plan</span>
            <span className="btn__hint">revela lugar y hora</span>
          </button>
        ) : (
          <div className="deploy__reveal" role="status" aria-live="polite">
            <dl className="deploy__facts">
              <div>
                <dt>cuándo</dt>
                <dd>{PLAN.dateLabel}</dd>
              </div>
              <div>
                <dt>dónde</dt>
                <dd>{PLAN.place}</dd>
              </div>
            </dl>
            <div className="deploy__actions">
              <button type="button" className="btn btn--ghost" onClick={download}>
                <span className="btn__brace">descargar .ics</span>
                <span className="btn__hint">para el calendario</span>
              </button>
              <button
                type="button"
                className="btn btn--ghost"
                onClick={() => setConfirmed(false)}
              >
                <span className="btn__brace">volver a confirmar</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
