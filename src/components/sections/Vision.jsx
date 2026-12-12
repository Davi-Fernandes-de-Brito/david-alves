import { vision, whatsappMessages } from '../../config/content.js';
import { images } from '../../config/images.js';
import ScrollText from '../shared/ScrollText.jsx';
import MaskedImage from '../shared/MaskedImage.jsx';
import Reveal from '../shared/Reveal.jsx';
import TextLink from '../shared/TextLink.jsx';
import { whatsappProps } from '../../utils/whatsapp.js';

// Título que se acende com a rolagem, texto à esquerda e fotografia alta à direita.
export default function Vision() {
  const [lead, ...rest] = vision.paragraphs;
  return (
    <section id="visao" tabIndex={-1} className="section vision theme-light" aria-labelledby="visao-title">
      <div className="container vision__grid">
        <ScrollText
          id="visao-title"
          className="h2 vision__title"
          lines={[{ text: 'Antes de definir uma imagem,' }, { text: 'é preciso compreender a pessoa.', em: true }]}
        />
        <Reveal className="vision__body" delay={120}>
          <p className="vision__lead">{lead}</p>
          {rest.map((p, i) => (
            <p key={p} className="vision__text stg" style={{ '--i': i }}>{p}</p>
          ))}
          <TextLink icon="arrowUpRight" {...whatsappProps('vision', whatsappMessages.vision)}>
            Conversar sobre o meu caso
          </TextLink>
        </Reveal>
        <div className="vision__media">
          <MaskedImage image={images.vision} ratio="4 / 5" direction="up" focus="50% 20%" sizes="(min-width: 900px) 36vw, 100vw" />
        </div>
      </div>
    </section>
  );
}
