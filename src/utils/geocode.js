import { site } from '../config/site.js';

const CACHE_KEY = 'da-geocode-v1';

// Encontra as coordenadas do endereço real do projeto quando elas não foram informadas em site.location.coords.
// Usa o Nominatim (OpenStreetMap), com cache no navegador para fazer no máximo uma consulta por visitante.
// Só aceita resultado dentro da caixa de segurança de Fortaleza (site.map.bounds).
export async function resolveCoords(signal) {
  if (site.location.coords) return site.location.coords;
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || 'null');
    if (cached && cached.address === site.location.address) return cached.coords;
  } catch {
    /* sem cache */
  }
  const { streetAddress, city, region } = site.location;
  const tries = [
    `street=${encodeURIComponent(streetAddress.replace(/^R\.\s*/, 'Rua ').replace(/^(.*?),\s*(\d+)$/, '$2 $1'))}&city=${encodeURIComponent(city)}&state=${encodeURIComponent('Ceará')}&country=Brasil`,
    `q=${encodeURIComponent(site.location.address)}`,
  ];
  const b = site.map.bounds;
  for (const query of tries) {
    const res = await fetch(`https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&countrycodes=br&accept-language=pt-BR&${query}`, { signal, headers: { Accept: 'application/json' } });
    if (!res.ok) continue;
    const [hit] = await res.json();
    if (!hit) continue;
    const lat = parseFloat(hit.lat);
    const lng = parseFloat(hit.lon);
    if (lat > b.south && lat < b.north && lng > b.west && lng < b.east) {
      const coords = { lat, lng };
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ address: site.location.address, coords }));
      } catch {
        /* cache indisponível */
      }
      return coords;
    }
  }
  return null;
}
