import { useRef } from 'react';
import { Fragment } from 'react';
import { useReducedMotion, useScrollLink } from '../../hooks/useMotion.js';

// Título cujas palavras acendem conforme a rolagem. A posição é gravada em --p (0..1) sem re-render.
// Com movimento reduzido, todas as palavras aparecem de imediato.
export default function ScrollText({ as: Tag = 'h2', lines, className = '', id }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  useScrollLink(
    ref,
    (p) => ref.current?.style.setProperty('--p', String(Math.min(1, Math.max(0, (p - 0.1) / 0.36)))),
    !reduced,
  );
  const words = lines.flatMap((l, li) => l.text.split(' ').map((w) => ({ w, em: l.em, li })));
  const full = lines.map((l) => l.text).join(' ');
  return (
    <Tag id={id} ref={ref} className={`stext ${reduced ? 'is-static' : ''} ${className}`} style={{ '--n': words.length }} aria-label={full}>
      {words.map((x, i) => (
        <Fragment key={i}>
          {i > 0 && words[i - 1].li !== x.li && <br aria-hidden="true" />}
          <span className={`stext__w ${x.em ? 'is-em' : ''}`} style={{ '--i': i }} aria-hidden="true">{x.w}</span>{' '}
        </Fragment>
      ))}
    </Tag>
  );
}
