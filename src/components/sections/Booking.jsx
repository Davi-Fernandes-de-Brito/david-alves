import { useMemo, useState } from 'react';
import { booking, services, whatsappMessages } from '../../config/content.js';
import { site } from '../../config/site.js';
import { whatsappProps, whatsappUrl } from '../../utils/whatsapp.js';
import SplitWords from '../shared/SplitWords.jsx';
import Picture from '../shared/Picture.jsx';
import { images } from '../../config/images.js';
import Reveal from '../shared/Reveal.jsx';
import Field from '../shared/Field.jsx';
import Button from '../shared/Button.jsx';
import { WhatsAppIcon } from '../shared/Icon.jsx';

const serviceOptions = [
  { value: '', label: 'Selecione' },
  ...services.items.filter((s) => s.confirmed).map((s) => ({ value: s.id, label: s.name })),
  { value: 'outro', label: 'Ainda não sei, quero conversar' },
];

function useTodayKey() {
  return useMemo(() => {
    try {
      return new Intl.DateTimeFormat('en-US', { weekday: 'long', timeZone: 'America/Fortaleza' }).format(new Date());
    } catch {
      return null;
    }
  }, []);
}

export default function Booking() {
  const today = useTodayKey();
  const [data, setData] = useState({ name: '', service: '', message: '' });
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);
  const [fallbackUrl, setFallbackUrl] = useState('');

  const change = (e) => {
    const { name, value } = e.target;
    setData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setStatus(null);
    setFallbackUrl('');
  };

  const submit = (e) => {
    e.preventDefault();
    const next = {};
    if (!data.name.trim()) next.name = 'Informe seu nome para iniciar a conversa.';
    if (!consent) next.consent = 'Autorize a abertura do WhatsApp com os dados preenchidos.';
    setErrors(next);
    if (Object.keys(next).length) {
      setStatus(null);
      const first = next.name ? 'name' : 'lead-consent';
      window.requestAnimationFrame(() => document.getElementById(first)?.focus());
      return;
    }

    const label = serviceOptions.find((option) => option.value === data.service)?.label;
    const message = [
      `Olá, David! Tudo bem?`,
      `Meu nome é ${data.name.trim()} e gostaria de conversar sobre um atendimento de visagismo.`,
      data.service === 'outro'
        ? 'Ainda estou conhecendo as opções e gostaria de uma orientação.'
        : data.service ? `Tenho interesse em: ${label || data.service}.` : '',
      data.message.trim() ? `Observações: ${data.message.trim()}` : '',
    ].filter(Boolean).join('\n\n');

    // O WhatsApp já identifica a conta que iniciou a conversa; não há necessidade de pedir o número novamente.
    const url = whatsappUrl(message);
    const popup = window.open(url, '_blank');
    if (popup) {
      try {
        popup.opener = null;
      } catch {
        // O WhatsApp já foi aberto; a restrição do navegador não deve interromper o formulário.
      }
      setFallbackUrl('');
      setStatus('opened-whatsapp');
    } else {
      setFallbackUrl(url);
      setStatus('popup-blocked');
    }
  };

  return (
    <section id="agendar" tabIndex={-1} className="section booking theme-petrol" aria-labelledby="agendar-title">
      <div className="container">
        <div className="booking__grid">
          <SplitWords
            id="agendar-title"
            as="h2"
            className="display booking__title"
            lines={[{ text: 'Vamos conversar sobre a imagem' }, { text: 'que você deseja construir?', em: true }]}
          />
          <div className="booking__side">
            <Reveal className="booking__wa" delay={80}>
              <p className="lead">{booking.text}</p>
              <Button size="lg" magnetic {...whatsappProps('contact_direct', whatsappMessages.contact)}>{booking.direct}</Button>
              <a className="booking__phone" {...whatsappProps('contact_phone', whatsappMessages.contact)}>
                <WhatsAppIcon size={18} />
                <span>{site.contact.phoneDisplay}</span>
              </a>
            </Reveal>
            <Reveal className="booking__photo">
              <Picture image={images.studio} focus="50% 35%" sizes="(min-width: 900px) 36vw, 100vw" className="booking__img" />
            </Reveal>
          </div>

          <div className="booking__main">
            <Reveal as="form" className="form" onSubmit={submit} noValidate delay={140} aria-labelledby="form-title">
              <div className="form__head">
                <h3 className="h3" id="form-title">{booking.formTitle}</h3>
                <p>{booking.formText}</p>
              </div>

              <Field
                id="name"
                label={booking.fields.name}
                value={data.name}
                onChange={change}
                error={errors.name}
                type="text"
                autoComplete="name"
                autoCapitalize="words"
                autoCorrect="off"
                spellCheck={false}
                enterKeyHint="next"
                maxLength={120}
                required
              />
              <Field id="service" kind="select" label={booking.fields.service} value={data.service} onChange={change} options={serviceOptions} />
              <Field id="message" kind="textarea" label={booking.fields.message} optional value={data.message} onChange={change} autoCapitalize="sentences" enterKeyHint="enter" maxLength={2000} />

              <div className={`form__consent ${errors.consent ? 'has-error' : ''}`}>
                <label htmlFor="lead-consent">
                  <input
                    id="lead-consent"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => {
                      setConsent(e.target.checked);
                      setErrors((current) => ({ ...current, consent: undefined }));
                      setStatus(null);
                      setFallbackUrl('');
                    }}
                    aria-invalid={errors.consent ? true : undefined}
                    aria-describedby={errors.consent ? 'err-consent consent-help' : 'consent-help'}
                  />
                  <span className="form__tick" aria-hidden="true" />
                  <span>Autorizo abrir o WhatsApp com os dados acima preenchidos para iniciar o atendimento. Ainda poderei revisar e enviar a mensagem por lá. Consulte a <a href={`${import.meta.env.BASE_URL}privacidade.html`} target="_blank" rel="noopener noreferrer">Política de Privacidade</a>.</span>
                </label>
                <p id="consent-help" className="form__note">O site não armazena os dados. A mensagem só será enviada depois que você confirmar no WhatsApp.</p>
                {errors.consent && <p className="field__err" id="err-consent" role="alert">{errors.consent}</p>}
              </div>

              <div className="form__foot">
                <Button type="submit" variant="primary" icon="arrow" size="lg" magnetic>{booking.button}</Button>
              </div>

              <div className="form__status" role="status" aria-live="polite">
                {status === 'opened-whatsapp' && <p className="is-success">WhatsApp aberto em outra aba. Revise a mensagem e envie por lá.</p>}
                {status === 'popup-blocked' && (
                  <p className="is-warn">O navegador bloqueou a nova aba. <a href={fallbackUrl} target="_blank" rel="noopener noreferrer">Abra o WhatsApp por este link</a>.</p>
                )}
              </div>
            </Reveal>
          </div>

          <Reveal delay={120} className="booking__info">
            <address className="booking__address">
              <span className="booking__label">Endereço</span>
              {site.location.streetAddress}<br />
              {site.location.neighborhood}, {site.location.city}, {site.location.region}<br />
              CEP {site.location.postalCode}
              <a className="booking__maps" href={site.location.mapsUrl} target="_blank" rel="noopener noreferrer">Abrir no Google Maps ↗</a>
            </address>
            <dl className="booking__hours" aria-label="Horário de funcionamento">
              <span className="booking__label">Horários</span>
              {site.hours.map((item, i) => (
                <div key={item.schemaDay} style={{ '--i': i }} className={`stg ${item.opens ? '' : 'is-closed'} ${item.schemaDay === today ? 'is-today' : ''}`}>
                  <dt>{item.day}{item.schemaDay === today && <span className="booking__today">Hoje</span>}</dt>
                  <dd>{item.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
