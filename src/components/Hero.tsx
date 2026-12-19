import { useEffect, useMemo, useRef, useState } from 'react';
import { BOOT_LINES, SITE, VIDEOS } from '../content';
import { monthsAndDaysSince, usePrefersReducedMotion } from '../lib';

export default function Hero({
  running,
  onRun,
}: {
  running: boolean;
  onRun: () => void;
}) {
  const reduced = usePrefersReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [booted, setBooted] = useState(0);
  const [now, setNow] = useState(() => new Date());

  const bootDone = booted >= BOOT_LINES.length;

  useEffect(() => {
    if (reduced) {
      setBooted(BOOT_LINES.length);
      return;
    }
    if (bootDone) return;
    const t = window.setTimeout(() => setBooted((b) => b + 1), booted === 0 ? 220 : 170);
    return () => window.clearTimeout(t);
  }, [booted, bootDone, reduced]);

  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 60_000);
    return () => window.clearInterval(t);
  }, []);

  const { months, days, totalDays } = useMemo(
    () => monthsAndDaysSince(SITE.startDate, now),
    [now],
  );

  const heroVideo = VIDEOS[0];

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (running && !reduced) {
      v.currentTime = 0;
      void v.play().catch(() => {});
    } else {
      v.pause();
    }
  }, [running, reduced]);

  return (
    <section id="setup" className="hero" aria-labelledby="hero-title">
      <div className="hero__copy">
        <div
          className="boot"
          onClick={() => setBooted(BOOT_LINES.length)}
          role="presentation"
          title="Clic para saltar el boot"
        >
          <div className="boot__bar">
            <span className="boot__dot" />
            <span className="boot__dot" />
            <span className="boot__dot" />
            <span className="boot__name">setup.ino</span>
          </div>
          <pre className="boot__log" aria-live="off">
            {BOOT_LINES.slice(0, reduced ? BOOT_LINES.length : booted).map((line, i) => (
              <span key={line} className={i === BOOT_LINES.length - 1 ? 'boot__ok' : undefined}>
                {line}
                {'\n'}
              </span>
            ))}
            {!bootDone && !reduced && <span className="boot__cursor">▍</span>}
          </pre>
        </div>

        <div className="hero__counter" aria-live="polite">
          <span className="hero__num" id="hero-title">
            {months === 0 ? 'recién' : `${months} ${months === 1 ? 'mes' : 'meses'}`}
          </span>
          <span className="hero__sub">
            {months === 0 && days === 0
              ? 'compilando…'
              : days === 0
                ? 'justo hoy · día ' + totalDays
                : `y ${days} ${days === 1 ? 'día' : 'días'} · día ${totalDays}`}
          </span>
        </div>

        <h1 className="hero__names">
          <span>{SITE.nameA}</span>
          <span className="hero__amp" aria-hidden="true">
            &amp;
          </span>
          <span>{SITE.nameB}</span>
        </h1>

        <p className="hero__tagline">
          {SITE.codename} · {SITE.tagline}
        </p>

        <div className="hero__actions">
          <button
            type="button"
            className="btn btn--primary"
            aria-pressed={running}
            onClick={onRun}
            onPointerDown={() => {
              // feedback inmediato en pointer-down (Apple HIG): el estilo :active hace el resto
            }}
          >
            <span className="btn__brace">{running ? 'running ●' : 'run()'}</span>
            <span className="btn__hint">{running ? 'luces encendidas' : 'enciende la luz'}</span>
          </button>
          <a className="btn btn--ghost" href="#git-log">
            ver git log()
          </a>
        </div>
      </div>

      <figure className={`hero__media ${running ? 'is-on' : ''}`}>
        <div className="phone">
          <div className="phone__notch" aria-hidden="true" />
          <video
            ref={videoRef}
            className="phone__video"
            poster={`${import.meta.env.BASE_URL}${heroVideo.poster}`}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={heroVideo.caption}
          >
            <source src={`${import.meta.env.BASE_URL}${heroVideo.src}`} type="video/mp4" />
          </video>
          <div className="phone__off" aria-hidden={running}>
            <span className="phone__off-line">{'Pin <3: LOW'}</span>
            <span className="phone__off-line phone__off-line--dim">
              pulsa run() para encender
            </span>
          </div>
        </div>
        <figcaption className="hero__cap">
          {running ? heroVideo.caption : 'sistema en reposo · 0 luces encendidas'}
        </figcaption>
      </figure>

      <a className="hero__scroll" href="#git-log" aria-label="Bajar a git log">
        <span className="hero__scroll-line" aria-hidden="true" />
        scroll
      </a>
    </section>
  );
}
