> **Arquivo histórico:** este documento descreve uma versão anterior do projeto. Para a estrutura e identidade atuais, consulte `README.md`, `GUIA-DE-EDICAO.md`, `DESIGN-SYSTEM.md` e `AUDITORIA-DESIGN.md`.

# Rodada de refinamento visual

- **Paleta** (`src/styles/tokens.css`): verde-petróleo profundo, oliva escuro e grafite, equilibrados com linho, marfim e areia quentes; cobre só em linhas, marcas e hover. Cada seção usa um tema (`theme-*`) com fundo em camadas.
- **Cartões**: raios (`--r-sm/md/lg`) e sombras (`--sh-dark/--sh-light`) centralizados nos tokens.
- **Instagram** (`Instagram.jsx`, `Reels.jsx`): painel escuro com cinco vídeos em alturas diferentes, parallax leve no desktop e carrossel com ímã no celular; o vídeo em reprodução destaca-se e os demais recuam.
- **Antes e depois**: comparador em 4:5. O enquadramento do "depois" do Resultado 2 é feito por CSS (`frame` em `src/config/images.js`); os arquivos originais não foram alterados.
- **Atendimento** (`Atendimento.jsx`): sem bolinhas, números ou barra de progresso; cada etapa se revela sozinha com a rolagem (`useChapterProgress`). Com movimento reduzido, tudo aparece de uma vez.
- **Celular**: ordem do conteúdo, botões em largura total, menu, comparador e carrossel pensados para telas pequenas.

## Rodada final
- **Abertura**: fotografia em tela cheia à direita (no celular, no topo), dissolvida no verde-petróleo por camadas de gradiente e vinheta que acalma o letreiro ao fundo; texto em coluna única, um botão principal e um link discreto; cabeçalho transparente sobre a abertura, que volta ao linho ao rolar. Removidos moldura, legenda e informações repetidas.
- **Botão do WhatsApp flutuante**: só entra depois da abertura e some perto do rodapé, sem cobrir CTAs.
- **Contato**: endereço e horários em linha própria, alinhados em duas colunas; endereço repetido removido do rodapé.
- **Detalhes**: quebras de título equilibradas, rodapé mais enxuto, faixa de vídeos sem cantos arredondados no celular, ajustes de tipografia em tablet e telas baixas.

## Paleta de três cores
Definida em `src/styles/tokens.css` (`--c-petrol`, `--c-linen`, `--c-copper`). Não há outras cores no código: sombras, bordas e textos secundários são transparências dessas três.
- **Verde-petróleo `#1f3537`**: fundos escuros, texto sobre linho, botões e sombras.
- **Linho `#efe8db`**: fundos claros, texto sobre petróleo, botões sobre fundo escuro.
- **Cobre `#c98f66`**: único destaque (linhas, ícones, hover, sublinhados e, sobre petróleo, rótulos e o itálico da chamada).
- Sobre linho o cobre não é usado em texto (contraste insuficiente); ali o destaque é feito por traços finos.
- Seções alternam linho, petróleo e linho com película de petróleo. Gradientes restantes são de uma só cor (véu da fotografia da abertura, linhas); removidos o brilho de cobre, o véu escuro sobre os vídeos e os filtros de cor.
- Favicon, ícone de iOS, páginas 404 e de privacidade seguem a mesma paleta.

## Evolução profunda (v7)
Pesquisa, sistema e decisões estão em `DESIGN-SYSTEM.md`. Principais mudanças: cantos quase retos, marcas de corte em cobre nas fotografias, Atendimento invertido e sem caixa, seletor e controles do comparador como texto com traço, faixa de vídeos de ponta a ponta, remoção do botão repetido "Ver perfil", fotografia da abertura pré-carregada e áreas de toque ampliadas.
