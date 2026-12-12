# David Alves — Visagismo masculino

Site institucional em React 19 + Vite 6. O projeto foi organizado para que a manutenção comum seja direta: **layout**, **seções** e **componentes compartilhados**. Não utiliza a divisão do Atomic Design.

## Executar localmente

```bash
npm ci
cp .env.example .env
npm run dev
```

Para gerar e conferir a versão de produção:

```bash
npm run build
npm run preview
```

O resultado do build fica em `dist/`.

## Estrutura do projeto

```text
src/
  pages/                   # composição e ordem das páginas
  components/
    layout/                # cabeçalho, rodapé, menu e estrutura global
    sections/              # Hero, Visão, Trabalhos, Atendimento, Instagram e Contato
    shared/                # botões, ícones, imagens, campos e recursos reutilizáveis
  config/                  # textos, dados do negócio, imagens e movimento
  hooks/                   # comportamento reutilizado entre componentes
  styles/                  # tokens, estilos globais, layout e seções
  utils/                   # WhatsApp e tratamento de erros
public/
  images/                  # fotografias e capas
  videos/                  # vídeos dos reels
```

## Onde editar

O passo a passo está em [`GUIA-DE-EDICAO.md`](./GUIA-DE-EDICAO.md). Os atalhos principais:

| O que deseja alterar | Arquivo / pasta |
|---|---|
| Ordem das seções | `src/pages/HomePage.jsx` |
| Textos e mensagens do WhatsApp | `src/config/content.js` |
| Nome, Instagram, telefone, endereço e horários | `src/config/site.js` |
| Fotografias e pares antes/depois | `src/config/images.js` e `public/images/` |
| Vídeos e capas | `public/videos/` e `public/images/reels/` |
| Cores, fontes e espaçamentos-base | `src/styles/tokens.css` |
| Componentes compartilhados | `src/components/shared/` e `src/styles/components.css` |
| Cabeçalho e rodapé | `src/components/layout/` e `src/styles/layout.css` |
| Aparência das seções | `src/components/sections/` e `src/styles/sections.css` |

## Identidade visual

A paleta usa exatamente três cores-base. Os outros tons no CSS são transparências dessas mesmas cores:

- Verde-petróleo: `#1f3537`
- Linho: `#efe8db`
- Cobre: `#c98f66`

A tipografia usa Cormorant Garamond nos títulos e Manrope na interface e nos textos corridos. Consulte [`DESIGN-SYSTEM.md`](./DESIGN-SYSTEM.md) para as regras de uso.

## Reels

Os cinco vídeos ficam na seção Instagram. São carregados sob demanda e não começam sozinhos. Cada clique reproduz ou pausa o vídeo; o link do card abre a publicação original. Para substituir um vídeo, coloque o MP4 em `public/videos/`, a capa em `public/images/reels/` e atualize `content.reels` em `src/config/content.js`.

## WhatsApp e formulário

Os botões abrem o WhatsApp com mensagens contextualizadas, definidas em `src/config/content.js`. O formulário prepara uma mensagem no navegador; a pessoa revisa e confirma o envio dentro do WhatsApp. O site não envia a mensagem automaticamente.

## Antes da publicação

- Confirmar telefone, endereço e horários com o profissional.
- Confirmar autorização de uso das fotografias, vídeos e publicações.
- Executar `npm ci`, `npm run build` e `npm run preview`.
- Conferir hero, navegação, comparador, vídeos, formulário e rodapé em celular, tablet e desktop.
- Testar teclado, foco visível e preferência por movimento reduzido.

## Publicar no GitHub Pages

Primeira vez, com o Git instalado (troque `SEU-USUARIO` e `NOME-DO-REPOSITORIO`):

```bash
git init -b main
git add .
git commit -m "Site David Alves"
git remote add origin https://github.com/SEU-USUARIO/NOME-DO-REPOSITORIO.git
git push -u origin main
```

O endereço e o caminho do site são detectados automaticamente pelo workflow (`https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`). Para domínio próprio, defina `VITE_BASE_PATH=/` e `VITE_SITE_URL` (veja `.env.example`).

1. Envie o conteúdo do projeto (incluindo `.github`) para a branch `main`.
2. Em **Settings → Pages → Build and deployment**, selecione **GitHub Actions**.
3. Aguarde o workflow `Deploy Vite site to GitHub Pages` concluir e confira a página inicial, a política de privacidade, o sitemap e a página 404.

As variáveis `VITE_` são incorporadas ao bundle do navegador. Use-as apenas para valores públicos; nunca coloque senhas ou tokens privados nelas.
