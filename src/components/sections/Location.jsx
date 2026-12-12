import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { site } from '../../config/site.js';
import SplitWords from '../shared/SplitWords.jsx';
import Reveal from '../shared/Reveal.jsx';
import Button from '../shared/Button.jsx';
import TextLink from '../shared/TextLink.jsx';

// O Leaflet (e o CSS dele) só é baixado quando a seção está perto de aparecer na tela.
const LocationMap = lazy(() => import('../shared/LocationMap.jsx'));

// Onde atende: mapa amplo e interativo e, abaixo, duas áreas discretas (endereço e como chegar).
// Todos os dados vêm de site.location (src/config/site.js).
export default function Location() {
  const { streetAddress, neighborhood, city, region, postalCode, routeUrl, wazeUrl } = site.location;
  const holder = useRef(null);
  const [near, setNear] = useState(typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const el = holder.current;
    if (!el || near) return undefined;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '500px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [near]);

  return (
    <section id="localizacao" tabIndex={-1} className="section loc theme-light" aria-labelledby="localizacao-title">
      <div className="container">
        <div className="loc__head">
          <SplitWords id="localizacao-title" as="h2" className="h2" lines={[{ text: 'Onde me' }, { text: 'encontrar.', em: true }]} />
        </div>

        <div className="loc__map" ref={holder}>
          {near && (
            <Suspense fallback={<p className="locmap__msg" role="status">Carregando o mapa…</p>}>
              <LocationMap />
            </Suspense>
          )}
        </div>

        <div className="loc__info">
          <Reveal className="loc__block">
            <h3 className="loc__label">Endereço</h3>
            <address className="loc__address">
              <span className="loc__street">{streetAddress}</span>
              <span>{neighborhood}, {city} – {region}</span>
              <span>CEP {postalCode}</span>
            </address>
          </Reveal>
          <Reveal className="loc__block" delay={100}>
            <h3 className="loc__label">Como chegar</h3>
            <p className="loc__how">Abra a rota no aplicativo de navegação do seu celular e siga até o endereço.</p>
            <div className="loc__actions">
              <Button href={routeUrl} icon="arrowUpRight" target="_blank" rel="noopener noreferrer">Como chegar</Button>
              <TextLink href={wazeUrl} external>Abrir no Waze</TextLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
