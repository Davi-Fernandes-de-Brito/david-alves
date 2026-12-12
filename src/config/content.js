// Conteúdo editável do site: textos, mensagens do WhatsApp e lista de reels.

export const hero = {
  name: 'David Alves',
  eyebrow: 'Visagismo masculino em Fortaleza',
  place: 'Aldeota, Fortaleza',
  headline: ['Imagem não é apenas aparência.', 'É comunicação.'],
  lead: 'Uma abordagem de visagismo que considera características individuais, intenção e identidade na construção da imagem masculina.',
  ctaPrimary: { label: 'Solicitar atendimento' }, // abre o WhatsApp (mensagem em `whatsappMessages.hero`)
  ctaSecondary: { label: 'Conheça meu trabalho', href: '#visao' },
};

// Mensagens iniciais enviadas ao WhatsApp, de acordo com a seção do botão.
export const whatsappMessages = {
  hero: 'Olá, David! Conheci seu trabalho pelo site e gostaria de entender melhor como funciona o atendimento de visagismo.',
  header: 'Olá, David! Gostaria de conversar sobre um atendimento de visagismo. Pode me orientar sobre os próximos passos?',
  floating: 'Olá, David! Estou conhecendo seu trabalho e gostaria de tirar algumas dúvidas sobre o atendimento.',
  services: 'Olá, David! Tenho interesse em conhecer melhor os serviços de visagismo. Poderia me passar mais informações?',
  vision: 'Olá, David! Li sobre sua proposta de visagismo e gostaria de conversar sobre como ela pode me ajudar a construir minha imagem.',
  works: 'Olá, David! Vi os trabalhos apresentados no site e gostaria de conversar sobre uma possível transformação.',
  process: 'Olá, David! Conheci as etapas do atendimento pelo site e gostaria de saber como posso começar.',
  content: 'Olá, David! Conheci seus conteúdos pelo site e gostaria de receber mais informações sobre o atendimento.',
  contact: 'Olá, David! Tudo bem? Gostaria de conversar sobre um atendimento de visagismo. Como podemos começar?',
};

export const vision = {
  title: 'Antes de definir uma imagem, é preciso compreender a pessoa.',
  paragraphs: [
    'O visagismo começa por uma pergunta que o espelho sozinho não responde: o que esta pessoa quer comunicar?',
    'Traços, proporções, cor e textura do cabelo entram na conversa, mas não decidem sozinhos. A imagem é construída a partir da intenção, e não imposta de fora.',
  ],
};

export const works = {
  title: 'Antes e depois.',
  intro: 'Cada análise considera características individuais, rotina e intenção para construir escolhas visuais coerentes com a pessoa.',
  compareNote: 'Arraste o divisor, ou use as setas do teclado, para comparar. Escolha abaixo o resultado que deseja ver.',
  cta: 'Conversar sobre um atendimento',
};

export const services = {
  title: 'Como posso ajudar.',
  items: [
    {
      id: 'consultoria',
      name: 'Consultoria de visagismo',
      text: 'Uma conversa e uma análise para definir a imagem que faz sentido para você, antes de qualquer corte.',
      confirmed: true,
    },
  ],
  cta: 'Solicitar informações',
  ctaIntro: 'Quer saber como funciona o atendimento?',
};

export const process = {
  title: 'Como é um atendimento',
  steps: [
    { title: 'Conversa', text: 'Quem você é, o que faz, o que quer comunicar.' },
    { title: 'Compreensão das necessidades', text: 'Rotina, referências, o que incomoda e o que funciona hoje.' },
    { title: 'Análise e direcionamento', text: 'Leitura das características individuais e definição do caminho visual.' },
    { title: 'Execução da proposta', text: 'O trabalho feito com o direcionamento combinado.' },
  ],
};

export const content = {
  title: 'No Instagram.',
  text: 'Análises de visagismo, explicações, trabalhos e bastidores publicados no perfil.',
  cta: 'Ver perfil',
  handleLabel: 'Acompanhe no Instagram',
  reelsLabel: 'Vídeos do Instagram',
  // VÍDEOS DA SEÇÃO INSTAGRAM (carrossel infinito, um vídeo em destaque por vez)
  // Para acrescentar ou trocar um vídeo, edite apenas esta lista; o carrossel se adapta a qualquer quantidade (2 ou mais).
  //   video   = arquivo dentro de public/ (ex.: public/videos/reel-6.mp4). Mantenha a trilha de áudio original.
  //   poster  = imagem de capa dentro de public/ (ex.: public/images/reels/reel-6.jpg), proporção 9:16.
  //   url     = publicação no Instagram (botão "Ver no Instagram").
  //   caption = (opcional) legenda exibida sobre a parte inferior do vídeo. Sem esta chave, nada é exibido.
  //   audio   = (opcional) escreva false somente se o arquivo realmente não tiver áudio; o botão de som fica indisponível.
  reels: [
    { url: 'https://www.instagram.com/reel/DbsuQlIx_q6/', video: 'videos/reel-1.mp4', poster: 'images/reels/reel-1.jpg' },
    { url: 'https://www.instagram.com/reel/DeatCAvRwQg/', video: 'videos/reel-2.mp4', poster: 'images/reels/reel-2.jpg' },
    { url: 'https://www.instagram.com/reel/DdugiR1xipO/', video: 'videos/reel-3.mp4', poster: 'images/reels/reel-3.jpg' },
    { url: 'https://www.instagram.com/reel/DdbyXV-R0fn/', video: 'videos/reel-4.mp4', poster: 'images/reels/reel-4.jpg' },
    { url: 'https://www.instagram.com/reel/Dav-yuvxt0h/', video: 'videos/reel-5.mp4', poster: 'images/reels/reel-5.jpg' },
  ],
};

export const booking = {
  title: 'Vamos conversar sobre a imagem que você deseja construir?',
  text: 'O WhatsApp é o canal principal de atendimento. Conte o que você procura e combinamos os próximos passos.',
  direct: 'Falar agora no WhatsApp',
  formTitle: 'Prefere deixar uma mensagem?',
  formText: 'Preencha os campos e o WhatsApp abre com o texto pronto para você revisar e enviar.',
  button: 'Preparar mensagem',
  infoTitle: 'Onde me encontrar',
  fields: { name: 'Nome', service: 'Serviço de interesse', message: 'Mensagem' },
};
