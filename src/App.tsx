import { useEffect, useState } from 'react';
import StatusBar from './components/StatusBar';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import Timeline from './components/Timeline';
import MoodSlider from './components/MoodSlider';
import Deploy from './components/Deploy';
import { MOODS, PLAN, SITE, type Mood } from './content';

export default function App() {
  const [mood, setMood] = useState<Mood>(MOODS[1]);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--accent', mood.accent);
    root.style.setProperty('--accent-soft', mood.accentSoft);
  }, [mood]);

  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className={`app ${running ? 'is-running' : ''}`}>
      <a className="skip" href="#recuerdos">
        Saltar a los recuerdos
      </a>
      <StatusBar accent={mood.accent} />

      <main>
        <Hero running={running} onRun={() => setRunning((r) => !r)} />

        <div className="reveal">
          <Gallery />
        </div>

        <div className="reveal">
          <Timeline />
        </div>

        <div className="reveal">
          <MoodSlider onMood={setMood} />
        </div>

        <div className="reveal">
          <Deploy />
        </div>
      </main>

      <footer className="footer">
        <div className="footer__row">
          <span className="footer__brand">
            {SITE.codename} · {SITE.version}
          </span>
          <span className="footer__names">
            {SITE.nameA} &amp; {SITE.nameB}
          </span>
        </div>
        <p className="footer__note">
          Compilado con cariño y sin warnings. Hecho para {SITE.nameB}, con la esperanza de que
          se ría al ver el diff. · Próxima release: {PLAN.dateLabel.split('·')[0].trim()} (y las
          que hagan falta).
        </p>
        <p className="footer__hint">
          pista: pulsa el LED tres veces · o abre la consola (F12) ·
          <span className="footer__fake-link"> /dev/secret</span>
        </p>
      </footer>
    </div>
  );
}
