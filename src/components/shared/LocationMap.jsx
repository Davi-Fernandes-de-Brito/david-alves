import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { site } from '../../config/site.js';
import { resolveCoords } from '../../utils/geocode.js';
import { useReducedMotion } from '../../hooks/useMotion.js';

// Marcador: etiqueta com o nome (a "seta" aponta para o alfinete) e alfinete de cobre.
const pinHtml = `
  <span class="pin__tag">${site.name}</span>
  <svg class="pin__shape" viewBox="0 0 40 52" width="34" height="44" aria-hidden="true" focusable="false">
    <path d="M20 50.5C20 50.5 3.5 33 3.5 20a16.5 16.5 0 0 1 33 0c0 13-16.5 30.5-16.5 30.5Z" />
    <circle cx="20" cy="20" r="6.2" />
  </svg>`;

// Mapa interativo (Leaflet + OpenStreetMap): arrastar, zoom por botões, gesto de pinça e teclado.
// A roda do mouse só dá zoom depois de um clique no mapa, para não "sequestrar" a rolagem da página.
export default function LocationMap({ onFail }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const [status, setStatus] = useState('loading'); // loading | ready | error

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const ctrl = new AbortController();
    let map;
    let alive = true;

    resolveCoords(ctrl.signal)
      .then((coords) => {
        if (!alive) return;
        if (!coords) throw new Error('sem coordenadas');
        const { map: cfg } = site;
        const center = [coords.lat, coords.lng];
        map = L.map(el, {
          center,
          zoom: cfg.zoom,
          minZoom: cfg.minZoom,
          maxZoom: cfg.maxZoom,
          zoomControl: false,
          attributionControl: false,
          scrollWheelZoom: false,
          zoomAnimation: !reduced,
          fadeAnimation: !reduced,
          markerZoomAnimation: !reduced,
        });
        L.tileLayer(cfg.tiles.url, { attribution: cfg.tiles.attribution, maxZoom: cfg.maxZoom, crossOrigin: true }).addTo(map);
        L.control.zoom({ position: 'bottomright', zoomInTitle: 'Aproximar', zoomOutTitle: 'Afastar' }).addTo(map);
        L.control.attribution({ position: 'bottomleft', prefix: false }).addTo(map);
        const icon = L.divIcon({ className: 'pin', html: pinHtml, iconSize: [132, 80], iconAnchor: [66, 80] });
        L.marker(center, { icon, title: `${site.name}: ${site.location.streetAddress}`, alt: `Localização de ${site.name}`, riseOnHover: true }).addTo(map);
        const on = () => map.scrollWheelZoom.enable();
        const off = () => map.scrollWheelZoom.disable();
        el.addEventListener('click', on);
        el.addEventListener('mouseleave', off);
        map.once('unload', () => {
          el.removeEventListener('click', on);
          el.removeEventListener('mouseleave', off);
        });
        setStatus('ready');
      })
      .catch((err) => {
        if (!alive || err?.name === 'AbortError') return;
        setStatus('error');
        onFail?.();
      });

    return () => {
      alive = false;
      ctrl.abort();
      if (map) map.remove();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={`locmap is-${status}`}>
      <div ref={ref} className="locmap__canvas" role="region" aria-label="Mapa interativo com a localização do atendimento" />
      {status === 'loading' && <p className="locmap__msg" role="status">Carregando o mapa…</p>}
      {status === 'error' && (
        <p className="locmap__msg" role="status">
          Não foi possível carregar o mapa agora. Use o botão “Como chegar” para abrir a rota.
        </p>
      )}
    </div>
  );
}
