// Rolagem animada até uma seção: acelera, atravessa o conteúdo depressa e desacelera ao chegar.
// Respeita "reduzir movimento" (salto direto) e é interrompida se a pessoa tocar, girar a roda ou usar o teclado.
const ease = (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2); // easeInOutQuart

let cancel = null;

export function targetTop(id) {
  const el = document.getElementById(id);
  if (!el) return null;
  if (id === 'inicio') return 0;
  // As seções têm cantos de cima arredondados que se sobrepõem à anterior; chega-se por baixo deles,
  // então a seção encosta no topo da tela sem faixa da seção anterior aparecendo.
  const radius = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
  return Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY + radius));
}

export function scrollToSection(id) {
  const to = targetTop(id);
  if (to === null) return false;
  const el = document.getElementById(id);
  const finish = () => {
    el?.focus({ preventScroll: true });
    if (window.location.hash !== `#${id}`) window.history.replaceState(null, '', `#${id}`);
  };
  if (cancel) cancel();
  const from = window.scrollY;
  const dist = to - from;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || Math.abs(dist) < 4) {
    window.scrollTo(0, to);
    finish();
    return true;
  }
  const duration = Math.min(1700, Math.max(850, 500 + Math.abs(dist) * 0.32));
  const root = document.documentElement;
  const prev = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto'; // sem suavização nativa competindo com a animação
  let raf = 0;
  const start = performance.now();
  const stop = () => {
    cancelAnimationFrame(raf);
    root.style.scrollBehavior = prev;
    ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach((e) => window.removeEventListener(e, onUser));
    cancel = null;
  };
  const onUser = () => stop();
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach((e) => window.addEventListener(e, onUser, { passive: true }));
  const tick = (now) => {
    const t = Math.min(1, (now - start) / duration);
    window.scrollTo(0, from + dist * ease(t));
    if (t < 1) raf = requestAnimationFrame(tick);
    else {
      stop();
      window.scrollTo(0, targetTop(id) ?? to); // ajuste final, caso o layout tenha mudado durante o trajeto
      finish();
    }
  };
  cancel = stop;
  raf = requestAnimationFrame(tick);
  return true;
}
