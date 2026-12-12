# Design System — David Alves

Conceito: **ateliê editorial**. Fotografia real em primeiro plano, texto em medida curta, cantos quase retos, traços finos de cobre e muito espaço. O site se comporta como um retrato impresso, não como uma página de serviços.

Os valores abaixo vivem em `src/styles/tokens.css`. Mudar um token muda o site inteiro. A implementação está organizada em `components/layout`, `components/sections` e `components/shared`; não há camadas de Atomic Design.

## 1. Pesquisa que orientou a direção

Foram analisados, por texto e estrutura (o ambiente não renderiza os sites, então tipografia e cor das referências não foram medidas):

| Referência | O que observei | O que adotei | O que descartei |
|---|---|---|---|
| **The Essential Man** (stylist masculino, theessentialman.com) | Voz em primeira pessoa, foto grande do profissional, dois formatos de trabalho explicados com clareza, um único convite à ação | Texto direto e pessoal, uma ação principal por tela | Faixa de logotipos de imprensa e depoimentos: não existem para David e **não foram inventados** |
| **Centro de Visagismo Philip Hallawell** (visagismo.com.br) | Ideia central de que a imagem externa encontra o senso de identidade interior; tom sereno, método nomeado, retratos do autor no ateliê | Vocabulário de identidade e proporção como eixo; marcas de corte como alusão a medir o rosto | Estrutura de curso e lista longa de menus |
| **Porters Barbers** (barbearia premium de Londres, estudo de redesenho em contra.com) | Fotografia como elemento principal do layout, abertura com imagem forte e um só botão, paleta escura quente com acentos de cobre/latão, serviços agrupados com clareza | Hero fotográfico com ação única; escuro profundo com cobre; hierarquia por intenção | Estética vintage (tijolo, latão, Edison): não é a identidade de David |

Identidade própria resultante: contemporânea e sóbria (petróleo e linho), com um único detalhe assinatura, as **marcas de corte em cobre** nos cantos das fotografias.

## 2. Cores (exatamente três)

| Token | Hex | Função |
|---|---|---|
| `--c-petrol` | `#1f3537` | Fundos escuros, texto sobre claro, botões, sombras |
| `--c-linen` | `#efe8db` | Fundos claros, texto sobre escuro, botões sobre escuro |
| `--c-copper` | `#c98f66` | Único destaque: linhas, marcas de corte, ícones, hover; texto apenas sobre petróleo |

Regras
- Qualquer outra cor é **transparência** dessas três (`--linen-76`, `--petrol-76`, bordas a 20%, película de petróleo a 7% no tom `theme-tint`).
- Contrastes: linho sobre petróleo 10,6:1; cobre sobre petróleo 4,7:1; petróleo sobre cobre 4,7:1 (hover de botões). Cobre sobre linho tem 2,3:1, por isso **nunca** é texto ali, só traço.
- Seções: `theme-petrol`, `theme-light` e `theme-tint`. Ritmo: petróleo, linho, petróleo, linho, linho com película, petróleo, petróleo.
- Sem gradientes de várias cores. Os únicos gradientes são de uma cor para transparência (véu da fotografia da abertura, linhas).

## 3. Tipografia

- **Principal (títulos, citações):** Cormorant Garamond, 500; itálico 400/500 para a "voz da pessoa". Só a partir de 1,5rem.
- **Secundária (texto, interface):** Manrope, 400 (texto), 500 (navegação), 600 (botões, rótulos).
- Rótulos em caixa-alta: 0,6875rem, 600, espaçamento 0,18 a 0,26em.

| Papel | Token | Tamanho |
|---|---|---|
| Micro | `--fs-micro` | 0,6875rem |
| Pequeno | `--fs-small` | 0,8125rem |
| Texto | `--fs-body` | 1 a 1,0625rem |
| Destaque | `--fs-lead` | 1,08 a 1,375rem |
| Título 3 | `--fs-h3` | 1,5 a 2,1rem |
| Título 2 | `--fs-h2` | 2,2 a 4,2rem |
| Display | `--fs-display` | 2,7 a 6,4rem |
| Título da abertura | `.hero__title` | 2,65 a 5,7rem (celular), 3,4 a 6rem (desktop) |

Entrelinha: 1 a 1,06 nos títulos, 1,6 no texto. Medida máxima de texto: 27 a 36 caracteres-em ("em"). Quebras de título balanceadas (`text-wrap: balance`).

## 4. Espaçamento, grade e proporções

- Escala base 8: `--s-1` 0,25 · `--s-2` 0,5 · `--s-3` 0,75 · `--s-4` 1 · `--s-5` 1,5 · `--s-6` 2 · `--s-7` 3 · `--s-8` 4,5 rem.
- Seção: `--sp-6` 4,25 a 9,5rem. Margem lateral `--gutter` 1,3 a 4,5rem. Largura máxima 1440px. Grade de 12 colunas, espaço `--gap`.
- Alinhamento: texto sempre alinhado à esquerda na mesma coluna da seção; imagens alternam lado (Visão à direita, Antes e depois à esquerda, Atendimento à direita) para quebrar a repetição.
- Proporções: fotografias 4:5; vídeos 9:16; comparador 4:5 (igual às fotografias originais, sem corte).

## 5. Bordas, sombras e tratamento de imagem

- Raios: `--r-sm` 2px, `--r-md` 3px (botões, controles), `--r-lg` 4px (fotografias). Pílula só em etiquetas pequenas.
- Linhas finas de 1px a 20% de opacidade; traços de cobre para destaque.
- Uma única sombra suave por modo (`--sh-light`, `--sh-dark`), sem brilho nem sombra colorida.
- **Fotografias e vídeos naturais:** sem filtro, sem sobreposição colorida. A única exceção é o véu de petróleo nas bordas da fotografia da abertura, que dissolve a imagem no fundo e acalma o letreiro ao fundo.
- **Marcas de corte** (`.crop`): quatro cantos de cobre a 10px da imagem, em Visão, Antes e depois e Atendimento. A abertura não leva marcas, para a fotografia ser a única protagonista.
- Segundo comparativo: enquadramento do "depois" feito por CSS (`frame` em `images.js`), sem alterar os arquivos.

## 6. Movimento e microinterações

- Durações: 0,2s (resposta imediata), 0,4 a 0,6s (interface), 0,9 a 1,4s (revelações), 2,4s (entrada lenta da fotografia da abertura). Curvas `--ease-out` e `--ease-in-out`.
- Revelações: títulos por máscara de palavras; fotografias por máscara (`clip-path`) com parallax leve; textos sobem e aparecem.
- Atendimento: serviço e quatro etapas numeradas sempre legíveis; uma única entrada suave, sem efeitos ligados à rolagem.
- Comparador: divisor arrastável com setas do teclado; início animado que para ao primeiro toque.
- Vídeos: tocam só ao toque, um por vez. Desktop: cinco cartões iguais com desnível fixo. Celular: carrossel com ímã e laço contínuo (último → primeiro), botões e contador.
- Links: sublinhado desenhado no hover. Botões: preenchimento troca para cobre no hover e a seta avança (sem movimento magnético). Sem pulso no WhatsApp flutuante.
- `prefers-reduced-motion`: tudo aparece sem animar.

## 7. Qualidade e acessibilidade — critérios de validação

Os itens abaixo são critérios que devem ser conferidos na versão executável antes da publicação; não devem ser considerados certificados por esta documentação.

- Contraste: validar texto normal em pelo menos 4,5:1 e texto grande em 3:1. Cobre sobre linho deve continuar restrito a traços e detalhes, não a texto pequeno.
- Alvos de toque: conferir links e controles com área confortável (idealmente 44 × 44 px).
- Teclado: conferir ordem lógica, foco visível, link “Pular para o conteúdo”, menu móvel e comparador.
- Movimento: conferir `prefers-reduced-motion` e garantir que nenhuma informação dependa de animação.
- Responsividade: conferir larguras de 360, 390, 430, 768, 1024, 1440 e 1920 px; não deve haver rolagem horizontal involuntária.
- Desempenho: verificar pré-carregamento da imagem da Hero, dimensões intrínsecas das imagens e carregamento dos vídeos somente sob demanda.

A auditoria estática atual está documentada em `RELATORIO-FINAL.md`. A validação visual, os testes em aparelho e o build de produção ainda precisam ser executados em um ambiente com dependências instaladas.
