import { useState } from 'react';
import { works, whatsappMessages } from '../../config/content.js';
import { comparisons } from '../../config/images.js';
import SplitWords from '../shared/SplitWords.jsx';
import Reveal from '../shared/Reveal.jsx';
import Button from '../shared/Button.jsx';
import Picture from '../shared/Picture.jsx';
import { whatsappProps } from '../../utils/whatsapp.js';
import BeforeAfter from './BeforeAfter.jsx';

// Seção exclusiva de antes e depois. O comparador ocupa a maior parte da composição;
// o seletor troca entre os resultados cadastrados em `comparisons` (images.js).
export default function Works() {
  const [idx, setIdx] = useState(0);
  const current = comparisons[idx];
  return (
    <section id="trabalhos" tabIndex={-1} className="section works theme-petrol" aria-labelledby="trabalhos-title">
      <div className="container works__grid">
        <div className="works__ba">
          <BeforeAfter key={current.id} before={current.before} after={current.after} />
        </div>
        <div className="works__text">
          <SplitWords id="trabalhos-title" as="h2" className="h2" lines={[{ text: 'Antes' }, { text: 'e depois.', em: true }]} />
          <Reveal delay={100} className="works__copy">
            <p className="lead">{works.intro}</p>
            <p className="sr-only">{works.compareNote}</p>
          </Reveal>

          {comparisons.length > 1 && (
            <Reveal delay={140} className="works__pick" role="group" aria-label="Escolher resultado">
              {comparisons.map((c, i) => (
                <button key={c.id} type="button" className={`pick ${i === idx ? 'is-on' : ''}`} aria-pressed={i === idx} onClick={() => setIdx(i)}>
                  <span className="pick__thumb">
                    <Picture image={c.after} sizes="72px" className="pick__img" focus="50% 20%" />
                  </span>
                  <span className="pick__label">{c.label}</span>
                </button>
              ))}
            </Reveal>
          )}
          <p className="sr-only" aria-live="polite">{`${current.label} de ${comparisons.length} selecionado`}</p>

          <Reveal delay={180}>
            <Button icon="arrow" {...whatsappProps('works', whatsappMessages.works)}>{works.cta}</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
