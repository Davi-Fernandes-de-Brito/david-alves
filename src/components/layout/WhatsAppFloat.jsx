import { useEffect, useState } from 'react';
import { whatsappMessages } from '../../config/content.js';
import { whatsappProps } from '../../utils/whatsapp.js';
import { WhatsAppIcon } from '../shared/Icon.jsx';

// Botão fixo no canto inferior direito. Entra depois que a abertura (que já traz o CTA) sai de cena,
// para não competir com a fotografia nem cobrir os botões do início.
export default function WhatsAppFloat({ ready }) {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const on = () => {
      const y = window.scrollY;
      const end = document.documentElement.scrollHeight - window.innerHeight - 140;
      setPast(y > window.innerHeight * 0.55 && y < end);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('resize', on);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('resize', on);
    };
  }, []);
  const show = ready && past;
  return (
    <a
      className={`wa-float ${show ? 'is-ready' : ''}`}
      aria-label="Falar com David Alves no WhatsApp"
      tabIndex={show ? undefined : -1}
      aria-hidden={show ? undefined : true}
      {...whatsappProps('floating_button', whatsappMessages.floating)}
    >
      <span className="wa-float__label" aria-hidden="true">Fale no WhatsApp</span>
      <span className="wa-float__btn">
        <WhatsAppIcon size={30} />
      </span>
    </a>
  );
}
