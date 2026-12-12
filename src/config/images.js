// Inventário central das fotografias usadas no site.
const BASE = import.meta.env.BASE_URL;
// Para trocar uma imagem, substitua os arquivos correspondentes em public/images.
// Cada comparativo usa `frame` (escala e deslocamento por CSS) para alinhar olhos e rosto sem tocar nos arquivos originais.
const img = (folder, name, w, h, alt, focus = '50% 50%') => ({
  name,
  width: w,
  height: h,
  alt,
  focus,
  src: `${BASE}images/${folder}/${name}-1600.webp`,
  srcSet: `${BASE}images/${folder}/${name}-800.webp 800w, ${BASE}images/${folder}/${name}-1600.webp 1600w`,
});

const uploadedImg = (folder, name, w, h, alt, focus = '50% 50%') => ({
  name,
  width: w,
  height: h,
  alt,
  focus,
  src: `${BASE}images/${folder}/${name}-full.webp`,
  srcSet: `${BASE}images/${folder}/${name}-800.webp 800w, ${BASE}images/${folder}/${name}-full.webp ${w}w`,
});

export const images = {
  hero: uploadedImg(
    'hero',
    'hero-david-alves',
    1080,
    1080,
    'David Alves sentado no estúdio, usando camisa escura e óculos',
    '50% 25%',
  ),

  // Fotografia da seção "A visão de David".
  vision: uploadedImg(
    'palestras',
    'david-alves-palestra-cabelinho-pra-tras',
    952,
    1269,
    'David Alves em palestra, com o microfone na mão, ao lado de um telão com a frase "Visagismo não é cabelinho pra trás."',
    '50% 20%',
  ),
  stageName: img(
    'palestras',
    'david-alves-palestra-tela-nome',
    1536,
    2048,
    'David Alves segurando um microfone em palestra, com seu nome projetado no telão',
    '60% 50%',
  ),
};

// Fotografia de bastidores usada na seção de contato.
images.studio = img(
  'trabalhos',
  'trabalho-04',
  1600,
  2000,
  'David Alves finalizando o cabelo de um cliente com spray, em estúdio com espelhos iluminados',
  '45% 35%',
);

// Pares de antes e depois. Inclua somente fotografias reais da MESMA pessoa, com autorização de uso.
// O comparador e o seletor da seção Trabalhos leem esta lista; um novo par basta ser acrescentado aqui.
export const comparisons = [
  {
    id: 'resultado-1',
    label: 'Resultado 1',
    before: {
      ...uploadedImg('comparativo', 'antes-camisa-preta', 853, 1066, 'Retrato inicial do primeiro comparativo, com camisa preta e fundo cinza', '50% 30%'),
      // O rosto do "antes" ocupa menos do quadro que o do "depois": escala de 4% ancorada na linha dos olhos.
      frame: { scale: 1.04, x: 0.0192, y: 0.0125 },
    },
    after: uploadedImg('comparativo', 'depois-camisa-cinza', 1638, 2048, 'Retrato final do primeiro comparativo, com camisa cinza em ambiente iluminado', '50% 30%'),
  },
  {
    id: 'resultado-2',
    label: 'Resultado 2',
    before: uploadedImg('comparativo', 'antes-camisa-verde-agua', 1320, 1650, 'Retrato inicial do segundo comparativo: homem de cabelo grisalho curto e sem barba, com camiseta verde-água, em ambiente amplo', '50% 30%'),
    after: {
      ...uploadedImg('comparativo', 'depois-polo-grafite', 1638, 2047, 'Retrato final do segundo comparativo: homem de cabelo grisalho penteado para o lado, com barba grisalha aparada e bigode, com camisa polo grafite', '50% 28%'),
      // Enquadramento por CSS (a fotografia original não é alterada): escala e deslocamento
      // medidos para que olhos, topo do cabelo e rosto coincidam com a fotografia anterior.
      // x e y = canto superior esquerdo da janela visível, em fração da imagem.
      frame: { scale: 1.24, x: 0.1354, y: 0.0257 },
    },
  },
];
