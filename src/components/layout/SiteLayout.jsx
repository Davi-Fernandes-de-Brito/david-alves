import Header from './Header.jsx';
import Footer from './Footer.jsx';
import ScrollProgress from './ScrollProgress.jsx';
import WhatsAppFloat from './WhatsAppFloat.jsx';

// Estrutura global: acessibilidade, cabeçalho, conteúdo, rodapé e ações flutuantes.
export default function SiteLayout({ ready, children }) {
  return (
    <>
      <a href="#conteudo-principal" className="skip-link">
        Pular para o conteúdo
      </a>
      <ScrollProgress />
      <Header ready={ready} />
      <main id="conteudo-principal" tabIndex={-1}>{children}</main>
      <Footer />
      <WhatsAppFloat ready={ready} />
    </>
  );
}
