import { useEffect, useRef, useState } from 'react';
import { HEARTBEAT, SITE } from '../content';

/**
 * Indicador de estado estilo Arduino en la esquina.
 * El LED "Pin <3" reacciona al movimiento del cursor y al clic
 * (más rápido = más brillo). Tres clics revelan un mensaje secreto.
 */
export default function StatusBar({ accent }: { accent: string }) {
  const [secret, setSecret] = useState(false);
  const ledRef = useRef<HTMLSpanElement>(null);
  const lastPos = useRef<{ x: number; y: number; t: number } | null>(null);
  const raf = useRef(0);
  const target = useRef(0);
  const current = useRef(0);

  useEffect(() => {
    const tick = () => {
      current.current += (target.current - current.current) * 0.12;
      target.current *= 0.94;
      if (ledRef.current) {
        const v = Math.min(1, Math.max(0, current.current));
        ledRef.current.style.setProperty('--led', String(v));
      }
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      const prev = lastPos.current;
      if (prev) {
        const dt = Math.max(1, now - prev.t);
        const dist = Math.hypot(e.clientX - prev.x, e.clientY - prev.y);
        const speed = Math.min(1, dist / dt / 1.8);
        target.current = Math.max(target.current, speed);
      }
      lastPos.current = { x: e.clientX, y: e.clientY, t: now };
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const clicks = useRef(0);
  const pulse = () => {
    target.current = 1;
    clicks.current += 1;
    if (clicks.current >= 3) {
      clicks.current = 0;
      setSecret((s) => !s);
    }
  };

  return (
    <header className="statusbar">
      <div className="statusbar__left">
        <span className="brand">{SITE.codename}</span>
        <span className="brand__ver">{SITE.version}</span>
      </div>
      <div className="statusbar__right">
        <button
          type="button"
          className="led-chip"
          onClick={pulse}
          onPointerDown={() => {
            target.current = 1;
          }}
          aria-label="Indicador Pin <3. Tócalo tres veces para un mensaje secreto."
          title="Pin <3: heartbeat · clic 3 veces"
          style={{ ['--accent' as string]: accent }}
        >
          <span className="led" ref={ledRef} aria-hidden="true" />
          <span className="led-chip__txt">{'Pin <3 · HEARTBEAT'}</span>
        </button>
        <span className="serial-chip">
          <span className="serial-chip__key">SERIAL</span>
          <span className="serial-chip__val">{secret ? '❤ SECRET' : 'OK'}</span>
        </span>
      </div>
      {secret && (
        <p className="statusbar__secret" role="status">
          {HEARTBEAT.secret}
        </p>
      )}
    </header>
  );
}
