import { useCallback, useState } from 'react';
import SiteLayout from '../components/layout/SiteLayout.jsx';
import Intro from '../components/sections/Intro.jsx';
import Hero from '../components/sections/Hero.jsx';
import Vision from '../components/sections/Vision.jsx';
import Works from '../components/sections/Works.jsx';
import Atendimento from '../components/sections/Atendimento.jsx';
import Instagram from '../components/sections/Instagram.jsx';
import Location from '../components/sections/Location.jsx';
import Booking from '../components/sections/Booking.jsx';
import { reducedMotionNow } from '../hooks/useMotion.js';
import { intro } from '../config/motion.js';

// Ponto único para editar a ordem das seções da página inicial.
// A intro só roda uma vez por sessão e é ignorada com prefers-reduced-motion.
function shouldPlayIntro() {
  if (typeof window === 'undefined' || reducedMotionNow()) return false;
  try {
    if (sessionStorage.getItem(intro.storageKey)) return false;
    sessionStorage.setItem(intro.storageKey, '1');
  } catch {
    /* storage indisponível: toca a intro normalmente */
  }
  return true;
}

export default function HomePage() {
  const [playIntro] = useState(shouldPlayIntro);
  const [ready, setReady] = useState(!playIntro);
  const [introOn, setIntroOn] = useState(playIntro);
  const reveal = useCallback(() => setReady(true), []);
  const done = useCallback(() => setIntroOn(false), []);

  return (
    <>
      {introOn && <Intro onReveal={reveal} onDone={done} />}
      <SiteLayout ready={ready}>
        <Hero ready={ready} />
        <Vision />
        <Works />
        <Atendimento />
        <Instagram />
        <Location />
        <Booking />
      </SiteLayout>
    </>
  );
}
