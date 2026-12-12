import { useEffect, useRef } from 'react';
import Picture from '../shared/Picture.jsx';
import { reducedMotionNow, useInView } from '../../hooks/useMotion.js';

// Comparador antes/depois: mouse, toque (pointer events) e teclado (input range acessível).
// `before` e `after` devem ser fotografias da MESMA pessoa, com autorização de uso.
// A posição é gravada direto em uma variável CSS (--v), sem re-render durante o arraste.
// --v é a porção visível do "antes" (da esquerda até o divisor).
const layer = (image, label) =>
  image ? (
    <Picture image={image} sizes="(min-width: 900px) 46vw, 100vw" className="ba__img" frame={image.frame} focus="50% 50%" eager loading="eager" decoding="sync" draggable={false} />
  ) : (
    <div className="ba__empty" role="img" aria-label={`Espaço para fotografia: ${label}`} />
  );

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

export default function BeforeAfter({ before, after }) {
  const boxRef = useRef(null);
  const rangeRef = useRef(null);
  const value = useRef(50);
  const dragging = useRef(false);
  const touched = useRef(false);
  const raf = useRef(0);
  const [viewRef, inView] = useInView({ threshold: 0.5 });

  const apply = (v) => {
    const next = Math.min(100, Math.max(0, v));
    value.current = next;
    boxRef.current?.style.setProperty('--v', `${next}%`);
    const range = rangeRef.current;
    if (range) {
      range.value = String(Math.round(next));
      range.setAttribute('aria-valuetext', `${Math.round(100 - next)}% depois, ${Math.round(next)}% antes`);
    }
  };

  // Move o divisor com suavidade. Interrompido por qualquer interação do visitante.
  const tween = (to, ms = 700, done) => {
    cancelAnimationFrame(raf.current);
    if (reducedMotionNow()) {
      apply(to);
      done?.();
      return;
    }
    const from = value.current;
    const t0 = performance.now();
    const step = (now) => {
      const p = Math.min(1, (now - t0) / ms);
      apply(from + (to - from) * ease(p));
      if (p < 1) raf.current = requestAnimationFrame(step);
      else done?.();
    };
    raf.current = requestAnimationFrame(step);
  };

  // Uma única demonstração do movimento quando o comparador entra na tela.
  useEffect(() => {
    if (!inView || touched.current || reducedMotionNow()) return undefined;
    const t = setTimeout(() => {
      if (!touched.current) tween(32, 900, () => !touched.current && tween(50, 900));
    }, 350);
    return () => clearTimeout(t);
  }, [inView]);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const interact = () => {
    touched.current = true;
    boxRef.current?.setAttribute('data-touched', 'true');
    cancelAnimationFrame(raf.current);
  };

  const setFromX = (x) => {
    const r = boxRef.current.getBoundingClientRect();
    apply(((x - r.left) / r.width) * 100);
  };

  const down = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    interact();
    dragging.current = true;
    try {
      boxRef.current.setPointerCapture(e.pointerId);
    } catch {
      /* captura indisponível: segue sem ela */
    }
    setFromX(e.clientX);
  };
  const move = (e) => {
    if (dragging.current) setFromX(e.clientX);
  };
  const up = (e) => {
    dragging.current = false;
    try {
      boxRef.current.releasePointerCapture(e.pointerId);
    } catch {
      /* já liberada */
    }
  };

  const snap = (to) => {
    interact();
    tween(to, 650);
  };

  return (
    <div className="ba" ref={viewRef}>
      <div className="ba__stage">
      <div
        ref={boxRef}
        className="ba__box"
        data-touched={undefined}
        style={{ '--v': '50%' }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onLostPointerCapture={() => {
          dragging.current = false;
        }}
      >
        <div className="ba__layer ba__layer--before">{layer(before, 'Antes')}</div>
        <div className="ba__layer ba__layer--after">{layer(after, 'Depois')}</div>

        <span className="ba__chip ba__chip--l" aria-hidden="true">Antes</span>
        <span className="ba__chip ba__chip--r" aria-hidden="true">Depois</span>
        <span className="ba__hint" aria-hidden="true">Arraste</span>

        <span className="ba__handle" aria-hidden="true">
          <span className="ba__grip">
            <svg width="22" height="14" viewBox="0 0 22 14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 2 2 7l5 5M15 2l5 5-5 5" />
            </svg>
          </span>
        </span>

        <input
          ref={rangeRef}
          type="range"
          min="0"
          max="100"
          step="1"
          defaultValue="50"
          onChange={(e) => {
            interact();
            apply(Number(e.target.value));
          }}
          className="ba__range"
          aria-label="Comparar antes e depois: use as setas do teclado"
          aria-valuetext="50% depois, 50% antes"
        />
      </div>
      </div>

      <div className="ba__ctrl">
        <button type="button" className="ba__btn" onClick={() => snap(100)}>Ver antes</button>
        <button type="button" className="ba__btn" onClick={() => snap(50)}>Comparar</button>
        <button type="button" className="ba__btn" onClick={() => snap(0)}>Ver depois</button>
      </div>
    </div>
  );
}
