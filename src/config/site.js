// Dados gerais do site e canais de contato.
const env = import.meta.env;
const fallbackSiteUrl = 'https://davi-fernandes-de-brito.github.io/david-alves-visagismo-masculino';

const normalizePhone = (value) => (value || '').replace(/\D/g, '') || null;
const formatPhoneDisplay = (value) => {
  const digits = normalizePhone(value) || '';
  const national = digits.startsWith('55') ? digits.slice(2) : digits;
  if (national.length === 11) return `+55 ${national.slice(0, 2)} ${national.slice(2, 7)}-${national.slice(7)}`;
  if (national.length === 10) return `+55 ${national.slice(0, 2)} ${national.slice(2, 6)}-${national.slice(6)}`;
  return digits ? `+${digits}` : '';
};
// Coordenadas do atendimento (graus decimais). O projeto não traz esse dado: informe-o em VITE_MAP_LAT e VITE_MAP_LNG
// (arquivo .env) ou direto abaixo. Sem coordenadas, o mapa procura o endereço abaixo no Nominatim (OpenStreetMap)
// e só mostra o marcador se o resultado cair em Fortaleza. Com coordenadas confirmadas, essa busca não acontece.
const mapLat = parseFloat(env.VITE_MAP_LAT);
const mapLng = parseFloat(env.VITE_MAP_LNG);
const coords = Number.isFinite(mapLat) && Number.isFinite(mapLng) ? { lat: mapLat, lng: mapLng } : null;
const address = 'R. Padre Valdevino, 2546 - Aldeota, Fortaleza - CE, 60135-041, Brasil';
// Número oficial do atendimento: +55 85 8710-2722.
const whatsappNumber = normalizePhone(env.VITE_WHATSAPP_NUMBER || '558587102722');

export const site = {
  name: 'David Alves',
  role: 'Visagismo masculino',
  description:
    'Visagismo masculino com uma abordagem que considera características individuais, intenção e identidade na construção da imagem.',
  year: new Date().getFullYear(),
  url: (env.VITE_SITE_URL || fallbackSiteUrl).replace(/\/+$/, ''),
  instagram: { handle: '@davidalvess_', url: 'https://www.instagram.com/davidalvess_/' },
  contact: {
    whatsapp: whatsappNumber,
    phoneDisplay: env.VITE_WHATSAPP_DISPLAY || formatPhoneDisplay(whatsappNumber),
    email: env.VITE_CONTACT_EMAIL || null,
  },
  location: {
    address,
    display: 'R. Padre Valdevino, 2546 - Aldeota, Fortaleza - CE, 60135-041',
    streetAddress: 'R. Padre Valdevino, 2546',
    neighborhood: 'Aldeota',
    city: 'Fortaleza',
    region: 'CE',
    postalCode: '60135-041',
    country: 'BR',
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
    coords,
    // Rota: abre o aplicativo de navegação do visitante (no celular, o app instalado) com o destino já preenchido.
    routeUrl: `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(coords ? `${coords.lat},${coords.lng}` : address)}`,
    wazeUrl: coords ? `https://waze.com/ul?ll=${coords.lat},${coords.lng}&navigate=yes` : `https://waze.com/ul?q=${encodeURIComponent(address)}&navigate=yes`,
  },
  // Mapa interativo (Leaflet). Para trocar o provedor de mapas, altere só `tiles`.
  // Atenção: tile.openstreetmap.org é gratuito, mas sua política de uso pede tráfego moderado e atribuição visível;
  // se o site crescer, use um provedor próprio (MapTiler, Stadia Maps, etc.) com chave e troque url/attribution.
  map: {
    zoom: 17,
    minZoom: 12,
    maxZoom: 19,
    tiles: {
      url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
    },
    // Caixa de segurança (Fortaleza): resultados da busca por endereço fora dela são descartados.
    bounds: { south: -3.95, north: -3.6, west: -38.75, east: -38.4 },
  },
  hours: [
    { day: 'Segunda-feira', schemaDay: 'Monday', value: 'Fechado', opens: null, closes: null },
    { day: 'Terça-feira', schemaDay: 'Tuesday', value: '09:00–17:00', opens: '09:00', closes: '17:00' },
    { day: 'Quarta-feira', schemaDay: 'Wednesday', value: '09:00–17:00', opens: '09:00', closes: '17:00' },
    { day: 'Quinta-feira', schemaDay: 'Thursday', value: '09:00–19:00', opens: '09:00', closes: '19:00' },
    { day: 'Sexta-feira', schemaDay: 'Friday', value: '09:00–19:00', opens: '09:00', closes: '19:00' },
    { day: 'Sábado', schemaDay: 'Saturday', value: '09:00–19:00', opens: '09:00', closes: '19:00' },
    { day: 'Domingo', schemaDay: 'Sunday', value: 'Fechado', opens: null, closes: null },
  ],
};

export const nav = [
  { id: 'visao', label: 'Visão' },
  { id: 'trabalhos', label: 'Antes e depois' },
  { id: 'servicos', label: 'Atendimento' },
  { id: 'conteudo', label: 'Instagram' },
  { id: 'localizacao', label: 'Localização' },
  { id: 'agendar', label: 'Contato' },
];

// Navegação compacta do cabeçalho. O rodapé continua usando `nav` completo.
export const headerNav = [
  { id: 'inicio', label: 'Início' },
  { id: 'trabalhos', label: 'Trabalhos' },
  { id: 'conteudo', label: 'Instagram' },
  { id: 'localizacao', label: 'Como me encontrar' },
];
