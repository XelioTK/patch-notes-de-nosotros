import { useEffect, useState } from 'react';

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false,
  );
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return reduced;
}

/**
 * Contador de días juntos (el primer día cuenta como día 1) y su equivalencia
 * en "meses" de 30 días: el día 90 = 3 meses exactos.
 */
export function monthsAndDaysSince(isoDate: string, now: Date = new Date()) {
  const start = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(start.getTime())) return { months: 0, days: 0, totalDays: 0 };
  const end = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const elapsed = Math.round((end.getTime() - start.getTime()) / 86_400_000);
  if (elapsed < 0) return { months: 0, days: 0, totalDays: 0 };
  const totalDays = elapsed + 1;
  return {
    months: Math.floor(totalDays / 30),
    days: totalDays % 30,
    totalDays,
  };
}

export function buildIcs(opts: {
  title: string;
  description: string;
  location: string;
  datetime: string; // ISO local: YYYY-MM-DDTHH:mm:ss
  durationMinutes?: number;
}) {
  const start = new Date(opts.datetime);
  const end = new Date(start.getTime() + (opts.durationMinutes ?? 180) * 60_000);
  const fmt = (d: Date) =>
    `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}T${String(
      d.getHours(),
    ).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}00`;
  const esc = (s: string) => s.replace(/([,;\\])/g, '\\$1').replace(/\n/g, '\\n');
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Patch Notes de Nosotros//v0.3.0//ES',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${Date.now()}@patch-notes-de-nosotros`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(start)}`,
    `DTEND:${fmt(end)}`,
    `SUMMARY:${esc(opts.title)}`,
    `DESCRIPTION:${esc(opts.description)}`,
    `LOCATION:${esc(opts.location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}
