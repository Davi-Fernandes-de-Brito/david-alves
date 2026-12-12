import { useEffect, useState } from 'react';

// Retorna o id da seção de navegação que ocupa o centro da viewport.
// Na abertura (e em qualquer área fora das seções do menu) retorna null, para nenhum link ficar marcado.
export default function useActiveSection(ids) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;
    const watched = ids;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(ids.includes(e.target.id) ? e.target.id : null);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    );
    watched.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return active;
}
