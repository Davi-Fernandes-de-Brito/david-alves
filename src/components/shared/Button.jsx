import { useEffect, useRef } from 'react';
import Icon from './Icon.jsx';
import { reducedMotionNow } from '../../hooks/useMotion.js';

// variant: 'primary' (preenchido) | 'ghost' (contorno)
export default function Button({ href, onClick, variant = 'primary', icon = 'arrow', type, size, magnetic = false, children, ...rest }) {
  const ref = useRef(null);
  // Botão magnético: o botão e o rótulo seguem o cursor quando ele se aproxima (só com mouse; respeita movimento reduzido).
  useEffect(() => {
    const el = ref.current;
    if (!magnetic || !el || reducedMotionNow() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    const reach = 48;
    let raf = 0;
    const set = (mx, my, lx, ly) => {
      el.style.setProperty('--mx', `${mx}px`);
      el.style.setProperty('--my', `${my}px`);
      el.style.setProperty('--lx', `${lx}px`);
      el.style.setProperty('--ly', `${ly}px`);
    };
    const onMove = (e) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        const near = Math.abs(dx) < r.width / 2 + reach && Math.abs(dy) < r.height / 2 + reach;
        if (!near) return set(0, 0, 0, 0);
        const c = (v, m) => Math.max(-m, Math.min(m, v));
        set(c(dx * 0.28, 12), c(dy * 0.4, 9), c(dx * 0.1, 5), c(dy * 0.16, 4));
      });
    };
    const reset = () => set(0, 0, 0, 0);
    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', reset);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', reset);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [magnetic]);
  const Tag = href ? 'a' : 'button';
  return (
    <Tag
      ref={ref}
      href={href}
      onClick={onClick}
      type={href ? undefined : type || 'button'}
      className={`btn btn--${variant}${size ? ` btn--${size}` : ''}${magnetic ? ' btn--magnetic' : ''}`}
      {...rest}
    >
      <span className="btn__label">{children}</span>
      {icon && <Icon name={icon} size={16} className="btn__icon" />}
    </Tag>
  );
}
