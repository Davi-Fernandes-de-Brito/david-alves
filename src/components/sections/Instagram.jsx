import { content } from '../../config/content.js';
import { site } from '../../config/site.js';
import SplitWords from '../shared/SplitWords.jsx';
import Reveal from '../shared/Reveal.jsx';
import Icon from '../shared/Icon.jsx';
import Reels from './Reels.jsx';

// Cabeçalho centralizado (título, uma frase e o perfil) e, abaixo, um vídeo vertical em destaque (ver Reels.jsx).
export default function Instagram() {
  return (
    <section id="conteudo" tabIndex={-1} className="section ig theme-tint" aria-labelledby="conteudo-title">
      <div className="container">
        <div className="ig__head">
          <SplitWords id="conteudo-title" as="h2" className="h2" lines={[{ text: 'No' }, { text: 'Instagram.', em: true }]} />
          <Reveal delay={100} className="ig__copy">
            <p className="lead">{content.text}</p>
            <a className="ig__handle" href={site.instagram.url} target="_blank" rel="noopener noreferrer">
              <Icon name="instagram" size={20} />
              <span>{site.instagram.handle}</span>
              <Icon name="arrowUpRight" size={18} className="ig__handle-arrow" />
            </a>
          </Reveal>
        </div>
        <Reveal variant="fade" delay={120}><Reels /></Reveal>
      </div>
    </section>
  );
}
