import { useState } from 'react';
import { MOODS, type Mood } from '../content';

export default function MoodSlider({ onMood }: { onMood: (m: Mood) => void }) {
  const [index, setIndex] = useState(1);
  const mood = MOODS[index];

  const set = (i: number) => {
    setIndex(i);
    onMood(MOODS[i]);
  };

  const analog = Math.round((index / (MOODS.length - 1)) * 1023);

  return (
    <section id="analog-read" className="section" aria-labelledby="mood-title">
      <header className="section__head">
        <span className="section__kicker">03 · analogRead(A0)</span>
        <h2 className="section__title" id="mood-title">
          Medidor de ánimo de hoy
        </h2>
        <p className="section__lede">
          Mueve el potenciómetro. Cambia el voltaje, cambia el color y cambia la frase.
        </p>
      </header>

      <div className="mood">
        <div className="mood__reading" aria-hidden="true">
          <span className="mood__value">{analog}</span>
          <span className="mood__unit">/ 1023</span>
          <span className="mood__volt">{mood.reading}</span>
        </div>

        <div className="mood__slider">
          <label className="sr-only" htmlFor="mood-range">
            Ánimo de hoy
          </label>
          <input
            id="mood-range"
            type="range"
            min={0}
            max={MOODS.length - 1}
            step={1}
            value={index}
            style={{ ['--fill' as string]: (index / (MOODS.length - 1)) * 100 }}
            aria-valuetext={`${mood.label}: ${mood.phrase}`}
            onChange={(e) => set(Number(e.target.value))}
          />
          <div className="mood__ticks" aria-hidden="true">
            {MOODS.map((m, i) => (
              <span key={m.label} className={i === index ? 'is-active' : ''}>
                {m.label.replace('modo ', '')}
              </span>
            ))}
          </div>
        </div>

        <p className="mood__label" key={mood.label}>
          <span className="mood__tag">{mood.label}</span>
          <span className="mood__phrase">{mood.phrase}</span>
        </p>
      </div>
    </section>
  );
}
