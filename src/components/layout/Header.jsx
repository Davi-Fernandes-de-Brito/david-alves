import { useEffect, useMemo, useRef, useState } from 'react';
import { headerNav, site } from '../../config/site.js';
import useActiveSection from '../../hooks/useActiveSection.js';
import Icon from '../shared/Icon.jsx';
import Button from '../shared/Button.jsx';
import { whatsappMessages } from '../../config/content.js';
import { whatsappProps } from '../../utils/whatsapp.js';
import { scrollToSection } from '../../utils/smoothScroll.js';

export default function Header({ ready }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);
  const toggleRef = useRef(null);
  const ids = useMemo(() => headerNav.map((n) => n.id), []);
  const active = useActiveSection(ids);

  const navigateTo = () => setOpen(false);

  // Modo claro (padrão) ou escuro; a escolha fica salva só neste navegador.
  const [dark, setDark] = useState(() => typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'dark');
  const toggleTheme = () => {
    const next = !dark;
    const root = document.documentElement;
    root.classList.add('theme-anim');
    window.setTimeout(() => root.classList.remove('theme-anim'), 700);
    if (next) root.setAttribute('data-theme', 'dark');
    else root.removeAttribute('data-theme');
    try { localStorage.setItem('da-theme', next ? 'dark' : 'light'); } catch { /* armazenamento indisponível */ }
    setDark(next);
  };

  // Todos os links internos (#seção) do site rolam com animação, em vez de saltar.
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest?.('a[href^="#"]');
      const id = a?.getAttribute('href').slice(1);
      if (!id || !document.getElementById(id)) return;
      e.preventDefault();
      // espera o menu fechar (e liberar a rolagem da página) antes de começar
      window.requestAnimationFrame(() => window.requestAnimationFrame(() => scrollToSection(id)));
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  const closeMenu = () => {
    setOpen(false);
    window.requestAnimationFrame(() => toggleRef.current?.focus());
  };

  useEffect(() => {
    // Navegação fixa (sticky): permanece visível e apenas se compacta ao rolar.
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('is-locked', open);
    if (!open) return undefined;

    const menu = menuRef.current;
    const getItems = () => menu?.querySelectorAll('a[href], button:not([disabled])') || [];
    const frame = window.requestAnimationFrame(() => getItems()[0]?.focus());

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }

      if (e.key !== 'Tab') return;
      const items = getItems();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];

      if (e.shiftKey && (document.activeElement === first || !menu?.contains(document.activeElement))) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || !menu?.contains(document.activeElement))) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.cancelAnimationFrame(frame);
      document.body.classList.remove('is-locked');
    };
  }, [open]);

  return (
    <header className={`header ${scrolled ? 'is-scrolled' : ''} ${ready ? 'is-ready' : ''} ${open ? 'is-open' : ''}`}>
      <div className="header__bar">
        <a href="#inicio" className="header__brand" aria-label={`${site.name}, início`} onClick={() => navigateTo('inicio')}>
          <span className="header__name">{site.name}</span>
          <span className="header__role">{site.role}</span>
        </a>

        <nav className="header__nav" aria-label="Principal">
          {headerNav.map((n) => (
            <a key={n.id} href={`#${n.id}`} className={`header__link ${active === n.id ? 'is-active' : ''}`} aria-current={active === n.id ? 'location' : undefined}>
              <span>{n.label}</span>
            </a>
          ))}
        </nav>

        <div className="header__end">
          <button
            type="button"
            className="header__theme"
            onClick={toggleTheme}
            aria-pressed={dark}
            aria-label={dark ? 'Ativar modo claro' : 'Ativar modo escuro'}
            title={dark ? 'Modo claro' : 'Modo escuro'}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <g className="header__sun"><circle cx="12" cy="12" r="4" /><path d="M12 2.5v2M12 19.5v2M4.6 4.6L6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4L6 18M18 6l1.4-1.4" /></g>
              <path className="header__moon" d="M20 14.2A8 8 0 0 1 9.8 4a8 8 0 1 0 10.2 10.2z" />
            </svg>
          </button>
          <div className="header__cta">
            <Button {...whatsappProps('header', whatsappMessages.header)} variant="primary" icon={null} magnetic>
              Solicitar atendimento
            </Button>
          </div>
          <button
            type="button"
            ref={toggleRef}
            className="header__toggle"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="header__toggle-label">{open ? 'Fechar' : 'Menu'}</span>
            <Icon name={open ? 'close' : 'menu'} size={20} />
          </button>
        </div>
      </div>

      <div
        ref={menuRef}
        id="menu-mobile"
        className="menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu principal"
        hidden={!open}
        onClick={(e) => { if (e.target === e.currentTarget) closeMenu(); }}
      >
        <div className="menu__sheet">
          <nav aria-label="Menu móvel">
            {headerNav.map((n, i) => (
              <a key={n.id} href={`#${n.id}`} className="menu__link" style={{ '--i': i }} aria-current={active === n.id ? 'location' : undefined} onClick={() => navigateTo(n.id)}>
                <span>{n.label}</span>
              </a>
            ))}
          </nav>
          <div className="menu__foot">
            <a {...whatsappProps('mobile_menu', whatsappMessages.header)} className="menu__wa" onClick={closeMenu}>
              Solicitar atendimento
            </a>
            <div className="menu__meta">
              <a href={site.instagram.url} className="menu__ig" target="_blank" rel="noopener noreferrer" onClick={closeMenu}>
                <Icon name="instagram" size={18} /> {site.instagram.handle}
              </a>
              <span className="menu__place">{site.location.neighborhood}, {site.location.city}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
