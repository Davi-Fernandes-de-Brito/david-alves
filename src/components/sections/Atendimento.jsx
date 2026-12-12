import { services, process as proc, whatsappMessages } from '../../config/content.js';
import { images } from '../../config/images.js';
import { whatsappProps } from '../../utils/whatsapp.js';
import SplitWords from '../shared/SplitWords.jsx';
import Reveal from '../shared/Reveal.jsx';
import Button from '../shared/Button.jsx';
import MaskedImage from '../shared/MaskedImage.jsx';

// Serviço e processo em uma só composição: o que é o atendimento e o caminho até ele.
// As quatro etapas ficam sempre legíveis (uma única entrada suave, sem efeitos ligados à rolagem).
export default function Atendimento() {
  const items = services.items.filter((i) => i.confirmed);
  return (
    <section id="servicos" tabIndex={-1} className="section atend theme-light" aria-labelledby="servicos-title">
      <div className="container atend__grid">
        <div className="atend__media">
          <MaskedImage image={images.stageName} ratio={null} direction="right" focus="60% 40%" sizes="(min-width: 900px) 38vw, 100vw" />
        </div>
        <div className="atend__text">
          <SplitWords id="servicos-title" as="h2" className="h2" lines={[{ text: 'Como posso' }, { text: 'ajudar.', em: true }]} />
          {items.map((item, n) => (
            <Reveal key={item.id} className="atend__service" delay={100 + n * 140}>
              <h3 className="h3">{item.name}</h3>
              <p>{item.text}</p>
            </Reveal>
          ))}

          <Reveal className="atend__flow">
            <h3 id="processo" className="atend__sub">{proc.title}</h3>
            <ol className="atend__steps" aria-labelledby="processo">
              {proc.steps.map((step, i) => (
                <li key={step.title} className="step stg" style={{ '--i': i }}>
                  <span className="step__n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <div className="step__body">
                    <h4 className="step__title">{step.title}</h4>
                    <p>{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal className="atend__cta">
            <p>{services.ctaIntro}</p>
            <Button {...whatsappProps('services', whatsappMessages.services)}>{services.cta}</Button>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
