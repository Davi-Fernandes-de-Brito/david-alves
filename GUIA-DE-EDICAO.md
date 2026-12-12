# Guia rápido de edição — David Alves

Este projeto **não usa Atomic Design**. A organização foi simplificada para três pastas, com nomes diretos e responsabilidades fáceis de localizar.

## Onde editar

| Quero alterar... | Edite... |
|---|---|
| A ordem das seções da página inicial | `src/pages/HomePage.jsx` |
| Hero, Visão, Trabalhos, Atendimento, Instagram ou Contato | `src/components/sections/` — um arquivo por seção |
| Cabeçalho, menu, rodapé, botão flutuante ou estrutura global | `src/components/layout/` |
| Botões, ícones, imagens, campos e animações reutilizáveis | `src/components/shared/` |
| Textos, títulos, chamadas e mensagens pré-preenchidas do WhatsApp | `src/config/content.js` |
| Nome, Instagram, telefone, endereço, horários e menu | `src/config/site.js` |
| Fotografias e pares de antes/depois | `src/config/images.js` |
| Vídeos e imagens dos reels | `public/videos/` e `public/images/reels/` |
| Cores, fontes e escala de espaçamento | `src/styles/tokens.css` |
| Estilo dos componentes reutilizáveis | `src/styles/components.css` |
| Cabeçalho, rodapé e elementos fixos | `src/styles/layout.css` |
| Aparência das seções e comportamento responsivo | `src/styles/sections.css` |

## Estrutura

```text
src/
  pages/
    HomePage.jsx          # ordem da página inicial
  components/
    layout/                # estrutura global do site
    sections/              # seções da página
    shared/                # componentes reutilizáveis
  config/                  # textos, dados e inventário de imagens
  hooks/                   # comportamento compartilhado
  styles/                  # tokens e estilos
  utils/                   # WhatsApp e tratamento de erros
public/
  images/                  # fotografias e capas
  videos/                  # vídeos dos reels
```

## Como fazer alterações sem bagunçar o projeto

1. **Texto ou dado:** comece em `src/config/`; não procure pelo texto dentro do JSX se ele já estiver centralizado ali.
2. **Visual de uma seção:** altere o arquivo correspondente em `src/components/sections/` e as regras com o mesmo prefixo em `src/styles/sections.css`.
3. **Componente usado em vários lugares:** altere o arquivo em `src/components/shared/` e confira o impacto nas seções que o utilizam.
4. **Ordem da página:** mude somente a sequência de componentes em `src/pages/HomePage.jsx`.
5. **Imagem:** troque o arquivo em `public/images/` e atualize seus dados em `src/config/images.js`; mantenha texto alternativo descritivo e dimensões corretas.

## Executar e validar

```bash
npm ci
npm run dev
```

Antes de publicar:

```bash
npm run build
npm run preview
```

Confira pelo menos as larguras de 360–390 px, 768–820 px e 1280 px ou maiores. Teste o menu, os links do WhatsApp, o comparador, os vídeos e a navegação por teclado.


## Fotografias fora do site
`arquivo-imagens-nao-usadas/` guarda imagens que nenhuma seção usa (ver o LEIA-ME da pasta). Para reutilizar, mova para `public/images/` e cadastre em `src/config/images.js`.

## Instagram (vídeos)
Os vídeos ficam em `content.reels`, em `src/config/content.js` (instruções no comentário acima da lista). Para incluir um vídeo novo:
1. Copie o arquivo original, com o áudio, para `public/videos/` e uma capa 9:16 para `public/images/reels/`.
2. Acrescente uma linha na lista (`video`, `poster`, `url` e, se quiser, `caption`).

O carrossel infinito, os indicadores e os controles se adaptam sozinhos a qualquer quantidade de vídeos (2 ou mais). Os vídeos nunca tocam com som sozinhos: começam sem áudio e o visitante ativa o som. Para gerar uma capa a partir do vídeo: `ffmpeg -i reel-6.mp4 -frames:v 1 -vf scale=720:-2 reel-6.jpg`.

## Botões da abertura
Textos em `hero.ctaPrimary` (WhatsApp) e `hero.ctaSecondary` (rola até a Visão) em `src/config/content.js`. O ponto focal da fotografia fica em `--hero-focus`, em `src/styles/sections.css`.

## Onde me encontrar (mapa)
- **Dependência nova:** `leaflet`. Depois de baixar o projeto, rode **`npm install`** (não `npm ci`) uma vez para atualizar o `package-lock.json` e faça o commit dele; só então o `npm ci` do deploy volta a funcionar.
- **Coordenadas:** o projeto não traz as coordenadas do endereço. Informe `VITE_MAP_LAT` e `VITE_MAP_LNG` no `.env` (veja `.env.example`) ou em `src/config/site.js`. Sem elas, o mapa procura o endereço no Nominatim (OpenStreetMap) e só mostra o marcador se o resultado cair em Fortaleza. Confirme sempre no mapa se o marcador está sobre o endereço certo.
- **Provedor de mapas:** `site.map.tiles` em `src/config/site.js`. O padrão é o servidor público do OpenStreetMap (uso moderado e atribuição visível, que já aparece no mapa). Se o tráfego crescer, troque `url` e `attribution` por um provedor com chave (MapTiler, Stadia Maps etc.).
- **Rota:** botão "Como chegar" abre o aplicativo de navegação do visitante com o destino preenchido (links em `site.location.routeUrl` e `wazeUrl`).
