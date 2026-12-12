# Relatório final: rodada de refinamento

## Alterações
- **Hero:** botões "Solicitar atendimento" (WhatsApp, preenchido) e "Conheça meu trabalho" (contorno), mesmo peso; ponto focal por tela (`--hero-focus`); véu superior para legibilidade do cabeçalho; no celular os dois botões cabem na primeira tela (360×740, 390×844, 430×932); descritivo do cabeçalho oculto sobre a foto no celular.
- **Menu:** nenhum link ativo na abertura (antes marcava "Visão" ou "Contato").
- **Trabalhos:** ajuste de escala do "antes" do Resultado 1 (`frame` em `images.js`), arquivos originais intactos.
- **Atendimento:** serviço + quatro etapas numeradas sempre legíveis; removidos efeitos ligados à rolagem.
- **Instagram:** desktop com cinco cartões iguais e desnível fixo (sem parallax e sem a linha que cruzava os vídeos); celular com carrossel em laço contínuo, anterior/próximo, contador e setas do teclado; um vídeo por vez, sem reprodução automática.
- **Microdetalhes:** sem efeito magnético nos botões, sem pulso no WhatsApp flutuante, sem desfoque/rotação nos títulos; WhatsApp flutuante com contorno visível em fundos escuros; foco do cabeçalho com contraste; contorno dos campos 3:1; áreas de toque ≥ 40px.
- **Código:** removidos hooks, ícones, CSS e configurações sem uso; duplicatas do rodapé e do menu consolidadas; estrutura `layout/sections/shared` mantida; sem novas dependências. Fotos sem uso movidas para `arquivo-imagens-nao-usadas/`.

## Testes executados (esbuild + Chromium; 49/49 verificações automáticas)
Sem rolagem horizontal e sem erro de console em 360, 390, 430, 768, 1024 e 1440px; botões da abertura na primeira tela; menu ativo; comparador (arrastar, teclado, botões, seletor); formulário (validação e abertura do WhatsApp, com `wa.me` interceptado); carrossel (avançar/voltar em laço, volta à sequência do meio, ímã, teclado, cópias fora do foco, um vídeo por vez).

## Limitações
- `vite build` **não foi executado** (Vite indisponível offline); o código foi empacotado com esbuild. Rode `npm install && npm run build`.
- Fontes Cormorant Garamond e Manrope não carregaram no teste (Google Fonts bloqueado); capturas usaram fontes substitutas.
- Gesto de toque real não foi verificado (o Chromium headless não rola com toque sintético, nem no site anterior); o laço foi testado com rolagem programática. Teste em aparelho físico pendente.
- Vídeos testados com cópias em outro formato; os MP4 H.264 reais (24 MB no total) não foram reproduzidos.
- Alinhamento do "antes" do Resultado 1 estimado visualmente.
- Contato e Visão não mudaram de composição nesta rodada; só receberam os ajustes de contraste descritos.
