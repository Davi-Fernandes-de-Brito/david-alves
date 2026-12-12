import { hero, whatsappMessages } from '../../config/content.js';
import { images } from '../../config/images.js';
import Picture from '../shared/Picture.jsx';
import SplitWords from '../shared/SplitWords.jsx';
import Button from '../shared/Button.jsx';
import { whatsappProps } from '../../utils/whatsapp.js';

// Abertura: a fotografia ocupa o lado direito (no celular, o topo) e se dissolve no verde-petróleo;
// o texto fica em uma única coluna e os dois botões têm o mesmo peso visual, sem cobrir o rosto.
// O ponto focal da fotografia vem de `--hero-focus` (styles/sections.css), um valor por tamanho de tela.
export default function Hero({ ready }) {
  return (
    <section id="inicio" tabIndex={-1} className={`hero theme-petrol ${ready ? 'is-ready' : ''}`} aria-labelledby="inicio-title">
      <div className="hero__media">
        <Picture image={images.hero} eager sizes="(min-width: 900px) 62vw, 100vw" className="hero__img" style={{ objectPosition: 'var(--hero-focus)' }} />
        <span className="hero__veil" aria-hidden="true" />
      </div>

      <div className="hero__copy">
        <p className="hero__eyebrow">
          <span className="hero__name">{hero.name}</span>
          <span className="eyebrow hero__role">{hero.eyebrow}</span>
        </p>
        <SplitWords
          id="inicio-title"
          as="h1"
          className="display hero__title"
          lines={hero.headline.map((t, i) => ({ text: t, em: i === 1 }))}
          active={ready}
          delay={350}
        />
        <p className="hero__lead">{hero.lead}</p>
        <div className="hero__cta">
          <Button {...whatsappProps('hero', whatsappMessages.hero)} magnetic>{hero.ctaPrimary.label}</Button>
          <Button href={hero.ctaSecondary.href} variant="ghost" icon={null}>
            {hero.ctaSecondary.label}
          </Button>
        </div>
      </div>

      <p className="hero__place">{hero.place}</p>
    </section>
  );
}
