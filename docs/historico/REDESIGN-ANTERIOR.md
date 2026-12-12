> **Arquivo histórico:** este documento descreve uma versão anterior do projeto. Para a estrutura e identidade atuais, consulte `README.md`, `GUIA-DE-EDICAO.md`, `DESIGN-SYSTEM.md` e `AUDITORIA-DESIGN.md`.

# Relatório da segunda rodada de redesign

## Pedidos explícitos
- Seção **Visagismo removida** (componente, conteúdo, menu e estilos). O item 4 do briefing (evolução do Visagismo) não foi aplicado por conflito com este pedido.
- **Segundo antes e depois** na mesma seção Trabalhos: imagem 1 (camiseta verde-água) como antes e imagem 2 (polo grafite) como depois. Os arquivos estão em `public/images/comparativo` e os pares em `src/config/images.js` (`comparisons`). Um seletor com miniaturas alterna entre os resultados.
- **Mais animações**, todas com `prefers-reduced-motion` respeitado (ver abaixo).

## Paleta (src/styles/tokens.css)
| Cor | Função |
|---|---|
| Linho #F5F1E9, Marfim #FBFAF6 | fundos claros e cartão do formulário (predominância) |
| Areia #DED8CD | respiro na seção Atendimento |
| Verde-petróleo #263B3A | superfícies escuras pontuais (painel da abertura, Trabalhos, Contato) e botões |
| Oliva #53604F | apoio: fundos de imagem, botão do WhatsApp, marcadores do processo |
| Carvão #252B2A | texto principal e rodapé |
| Cinza mineral #626A65 | texto secundário |
| Cobre #A66D4F | detalhe: barra de progresso, sublinhados, pulso do WhatsApp |
Derivados para contraste de texto: cobre-ink #8C5A3F (sobre linho e marfim), cobre-deep #7A4B33 (sobre areia), cobre-soft #DFAE91 e mist #BCC7C1 (sobre verde-petróleo). Todos os pares de texto medidos ficaram acima de 4,9:1.

## Seções
- **Cabeçalho:** logotipo textual à esquerda, navegação centralizada com sublinhado em cobre, botão de contato à direita; barra translúcida com desfoque, que recolhe ao descer e volta ao subir. No mobile, botão "Menu" e painel verde-petróleo.
- **Abertura:** texto em linho à esquerda; à direita, painel verde-petróleo atravessado pela fotografia. Coreografia de entrada: painel e fotografia se revelam por recorte, título palavra a palavra, texto e botões em sequência.
- **Visão:** título cujas palavras acendem com a rolagem, texto à esquerda e fotografia alta à direita.
- **Antes e depois:** comparador de até 86% da altura da tela, divisor claro com alça, identificações no topo, dica "Arraste" que some após a interação, entrada em cortina e demonstração única do movimento. Mouse, toque, teclado e botões Ver antes, Comparar e Ver depois.
- **Atendimento:** serviço e processo juntos; a linha do processo se desenha com a rolagem e cada etapa acende ao entrar na tela.
- **Instagram:** um vídeo em destaque e quatro complementares em escalas e posições diferentes. Nada toca sozinho: o arquivo só é solicitado no primeiro toque, um vídeo por vez, e pausa ao sair da tela. Cinco vídeos e links originais mantidos.
- **Contato:** título e WhatsApp em superfície verde-petróleo; formulário em cartão marfim que sobe ao lado do título. Endereço, horários e fotografia de bastidores preservados.

## Verificação executada
Bundle com esbuild, capturas em 1440x900 e 390x844 (Chromium), sem erros de console, sem rolagem horizontal. Testados: seletor de resultados, teclado do comparador, vídeos sob demanda e exclusivos, menu móvel, execução com movimento reduzido. Não foram executados `vite build` nem o script de SEO (sem rede para instalar dependências); as fontes do Google não carregaram no ambiente de teste.

## Pendências
- Confirmar autorização de uso das fotografias dos dois pares.
- No primeiro par, os rostos têm enquadramentos diferentes; o segundo par está bem alinhado.
