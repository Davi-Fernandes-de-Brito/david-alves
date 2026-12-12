import { nav, site } from '../../config/site.js';
import Reveal from '../shared/Reveal.jsx';
import TextLink from '../shared/TextLink.jsx';
import Icon from '../shared/Icon.jsx';
import { whatsappMessages } from '../../config/content.js';
import { whatsappProps } from '../../utils/whatsapp.js';

export default function Footer() {
  return (
    <footer className="footer theme-petrol">
      <div className="container footer__grid">
        <Reveal className="footer__brand">
          <p className="footer__name">{site.name}</p>
          <p className="eyebrow">{site.role}</p>
        </Reveal>

        <Reveal as="nav" delay={100} className="footer__nav" aria-label="Rodapé">
          {nav.map((n) => (
            <TextLink key={n.id} href={`#${n.id}`}>
              {n.label}
            </TextLink>
          ))}
        </Reveal>

        <Reveal delay={200} className="footer__contact">
          <p className="footer__label">Contato</p>
          <TextLink href={site.instagram.url} external icon="arrowUpRight">
            <Icon name="instagram" size={16} /> {site.instagram.handle}
          </TextLink>
          <TextLink icon="arrowUpRight" {...whatsappProps('footer', whatsappMessages.contact)}>
            WhatsApp {site.contact.phoneDisplay}
          </TextLink>
          {site.contact.email && <TextLink href={`mailto:${site.contact.email}`}>{site.contact.email}</TextLink>}
        </Reveal>
      </div>
      <div className="container footer__legal">
        <small>
          © {site.year} {site.name}. Todos os direitos reservados.
        </small>
        <div className="footer__legal-links">
          <a href={`${import.meta.env.BASE_URL}privacidade.html`}>Política de Privacidade</a>
          <a href="#inicio" className="footer__top">Voltar ao topo</a>
        </div>
      </div>
    </footer>
  );
}
