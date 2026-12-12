import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { content } from '../../config/content.js';
import Icon from '../shared/Icon.jsx';
import { useReducedMotion } from '../../hooks/useMotion.js';

const BASE = import.meta.env.BASE_URL;
const COPIES = 3; // sequências idênticas em fila: a rolagem volta à do meio quando para (carrossel infinito)

// Um slide de vídeo. Só o slide central (`active`) toca; os demais ficam pausados.
// O vídeo só é pedido à rede quando o slide é ativado pela primeira vez.
function Slide({ reel, index, total, pos, active, copy, muted, volume, visible, autoplay, onSelect, onNoAudio }) {
  const videoRef = useRef(null);
  const wanted = useRef(false); // o visitante pediu para tocar
  const paused = useRef(false); // o visitante pediu para pausar
  const [armed, setArmed] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  // Som: o estado vem do carrossel; só o slide ativo toca, então nunca há dois vídeos com áudio.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = muted;
    v.volume = volume;
  }, [muted, volume, armed]);

  useEffect(() => {
    if (!active) {
      wanted.current = false;
      paused.current = false;
    } else if (autoplay) {
      setArmed(true);
    }
  }, [active, autoplay]);

  const start = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    const p = v.play();
    if (p && p.catch) {
      p.catch(() => {
        // Com som, o navegador pode recusar: tenta de novo sem áudio.
        if (!v.muted) {
          v.muted = true;
          v.play().catch(() => {});
        }
      });
    }
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return undefined;
    if (!active || !visible) {
      v.pause();
      return undefined;
    }
    if (!armed) return undefined;
    const should = wanted.current || (autoplay && !paused.current);
    if (!should) return undefined;
    // Pequena espera: se o carrossel ainda estiver se acomodando, o vídeo não começa para logo trocar de lugar.
    const t = setTimeout(start, wanted.current ? 0 : 350);
    return () => clearTimeout(t);
  }, [active, visible, armed, autoplay, start]);

  const toggle = () => {
    if (!active) return onSelect(pos);
    const v = videoRef.current;
    if (!armed) {
      wanted.current = true;
      paused.current = false;
      return setArmed(true);
    }
    if (v && v.paused) {
      wanted.current = true;
      paused.current = false;
      start();
    } else {
      wanted.current = false;
      paused.current = true;
      v?.pause();
    }
  };

  const label = active ? (playing ? 'Pausar vídeo' : 'Reproduzir vídeo') : `Ir para o vídeo ${index + 1}`;
  return (
    <li className="reels__item" role="group" aria-roledescription="slide" aria-label={`Vídeo ${index + 1} de ${total}`} aria-hidden={copy || undefined}>
      <button
        type="button"
        className={`reel ${active ? 'is-active' : ''} ${playing ? 'is-playing' : ''}`}
        aria-label={label}
        tabIndex={active && !copy ? 0 : -1}
        onClick={toggle}
      >
        {failed ? (
          <img className="reel__video" src={`${BASE}${reel.poster}`} alt="" loading="lazy" />
        ) : (
          <video
            ref={videoRef}
            className="reel__video"
            src={armed ? `${BASE}${reel.video}` : undefined}
            poster={`${BASE}${reel.poster}`}
            muted
            loop
            playsInline
            preload="none"
            disablePictureInPicture
            disableRemotePlayback
            aria-hidden="true"
            tabIndex={-1}
            onLoadedMetadata={(e) => {
              const v = e.currentTarget;
              // Firefox (mozHasAudio) e Safari (audioTracks) informam se há trilha; no Chrome o botão fica sempre disponível.
              if (v.mozHasAudio === false || (v.audioTracks && v.audioTracks.length === 0)) onNoAudio(index);
            }}
            onPlaying={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onError={() => armed && setFailed(true)}
          />
        )}
        <span className="reel__glyph" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="30" height="30" fill="currentColor">
            <path d="M8 5.6c0-1 1.1-1.6 1.9-1.1l9 5.9c.7.5.7 1.6 0 2.1l-9 5.9c-.8.5-1.9-.1-1.9-1.1z" />
          </svg>
        </span>
      </button>
    </li>
  );
}

// Carrossel infinito: um vídeo vertical (9:16) em destaque no centro, vizinhos esmaecidos nas laterais.
// Navegação: setas, indicadores, teclado (← →) e gesto lateral no celular (rolagem horizontal com ímã).
// O laço usa três sequências idênticas; quando a rolagem para, o carrossel volta discretamente à do meio.
export default function Reels() {
  const reels = content.reels;
  const total = reels.length;
  const reduced = useReducedMotion();
  const railRef = useRef(null);
  const stageRef = useRef(null);
  const touching = useRef(false);
  const [activePos, setActivePos] = useState(total);
  const [muted, setMuted] = useState(true); // sempre começa sem áudio
  const [volume, setVolume] = useState(1);
  const [visible, setVisible] = useState(false);
  const [noAudio, setNoAudio] = useState({});
  const autoplay = !reduced && !(typeof navigator !== 'undefined' && navigator.connection?.saveData);
  const current = activePos % total;
  const reel = reels[current];
  const silent = reel.audio === false || noAudio[current];

  const items = () => [...(railRef.current?.querySelectorAll('.reels__item') || [])];
  const centerOf = (el) => el.offsetLeft + el.offsetWidth / 2;
  const nearest = () => {
    const rail = railRef.current;
    const mid = rail.scrollLeft + rail.clientWidth / 2;
    let best = 0;
    let gap = Infinity;
    items().forEach((el, i) => {
      const d = Math.abs(centerOf(el) - mid);
      if (d < gap) {
        gap = d;
        best = i;
      }
    });
    return best;
  };
  const goTo = (i, behavior = 'auto') => {
    const rail = railRef.current;
    const el = items()[i];
    if (rail && el) rail.scrollTo({ left: centerOf(el) - rail.clientWidth / 2, behavior });
  };
  const smooth = reduced ? 'auto' : 'smooth';
  const step = (dir) => goTo(nearest() + dir, smooth);
  // Indicador: vai pela cópia mais próxima do vídeo atual, para o caminho ser sempre o mais curto.
  const goToIndex = (i) => {
    let best = i;
    for (let c = 0; c < COPIES; c++) if (Math.abs(i + c * total - activePos) < Math.abs(best - activePos)) best = i + c * total;
    goTo(best, smooth);
  };

  useLayoutEffect(() => {
    goTo(total);
    setActivePos(total);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return undefined;
    }
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(stage);
    const hide = () => document.hidden && setVisible(false);
    document.addEventListener('visibilitychange', hide);
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', hide);
    };
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return undefined;
    let raf = 0;
    let idle = 0;
    const update = () => {
      raf = 0;
      const box = rail.getBoundingClientRect();
      const mid = box.left + box.width / 2;
      items().forEach((el) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--k', Math.min(1, Math.abs(r.left + r.width / 2 - mid) / (r.width * 1.1)).toFixed(3));
      });
      setActivePos(nearest());
    };
    const recenter = () => {
      if (touching.current) return;
      const list = items();
      const w = list[total].offsetLeft - list[0].offsetLeft;
      if (rail.scrollLeft < w * 0.5) rail.scrollLeft += w;
      else if (rail.scrollLeft >= w * 1.5) rail.scrollLeft -= w;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
      clearTimeout(idle);
      idle = setTimeout(recenter, 160);
    };
    const down = () => { touching.current = true; };
    const up = () => {
      touching.current = false;
      clearTimeout(idle);
      idle = setTimeout(recenter, 220);
    };
    const onResize = () => {
      goTo(nearest());
      update();
    };
    update();
    rail.addEventListener('scroll', onScroll, { passive: true });
    rail.addEventListener('touchstart', down, { passive: true });
    rail.addEventListener('touchend', up, { passive: true });
    rail.addEventListener('touchcancel', up, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      rail.removeEventListener('scroll', onScroll);
      rail.removeEventListener('touchstart', down);
      rail.removeEventListener('touchend', up);
      rail.removeEventListener('touchcancel', up);
      window.removeEventListener('resize', onResize);
      clearTimeout(idle);
      if (raf) cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [total]);

  const onKeyDown = (e) => {
    if (e.target.matches?.('input[type="range"]')) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
  };

  const toggleMute = () => {
    if (silent) return;
    if (muted && volume === 0) setVolume(0.6);
    setMuted(!muted);
  };

  return (
    <div className="reels" role="region" aria-roledescription="carrossel" aria-label={content.reelsLabel} onKeyDown={onKeyDown}>
      <div className="reels__viewport" ref={stageRef}>
        <ul ref={railRef} className="reels__rail">
          {Array.from({ length: COPIES }, (_, c) => c).flatMap((c) =>
            reels.map((r, i) => {
              const pos = c * total + i;
              return (
                <Slide
                  key={`${c}-${r.video}`}
                  reel={r}
                  index={i}
                  total={total}
                  pos={pos}
                  active={pos === activePos}
                  copy={c !== 1}
                  muted={muted}
                  volume={volume}
                  visible={visible}
                  autoplay={autoplay}
                  onSelect={(p) => goTo(p, smooth)}
                  onNoAudio={(idx) => setNoAudio((n) => ({ ...n, [idx]: true }))}
                />
              );
            }),
          )}
        </ul>

        {/* Camada sobre o vídeo central: áudio no topo; legenda e link na base */}
        <div className="reels__hud">
          <div className="reels__audio">
            <button
              type="button"
              className="reels__mute"
              onClick={toggleMute}
              aria-pressed={!muted && !silent}
              aria-disabled={silent || undefined}
              aria-label={silent ? 'Este vídeo não tem áudio' : muted ? 'Ativar o som' : 'Silenciar'}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                <path d="M3 9.6v4.8h3.7l4.8 4V5.6l-4.8 4z" fill="currentColor" />
                {muted || silent ? (
                  <path d="M15.4 9.6l5 4.8M20.4 9.6l-5 4.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                ) : (
                  <path d="M15 9.1a4.2 4.2 0 0 1 0 5.8M17.7 6.6a7.8 7.8 0 0 1 0 10.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                )}
              </svg>
            </button>
          </div>
          <div className="reels__meta" key={current}>
            <a className="reels__open" href={reel.url} target="_blank" rel="noopener noreferrer">
              Ver no Instagram
              <Icon name="arrowUpRight" size={14} />
            </a>
          </div>
        </div>

        <button type="button" className="reels__nav reels__nav--prev" onClick={() => step(-1)} aria-label="Vídeo anterior">
          <Icon name="left" size={20} />
        </button>
        <button type="button" className="reels__nav reels__nav--next" onClick={() => step(1)} aria-label="Próximo vídeo">
          <Icon name="right" size={20} />
        </button>
      </div>

      <div className="reels__dots" role="group" aria-label="Escolher vídeo">
        {reels.map((r, i) => (
          <button key={r.video} type="button" className="reels__dot" aria-label={`Ir para o vídeo ${i + 1}`} aria-current={i === current ? 'true' : undefined} onClick={() => goToIndex(i)} />
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{`Vídeo ${current + 1} de ${total}`}</p>
    </div>
  );
}
