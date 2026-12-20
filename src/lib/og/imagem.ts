/** Desenha a imagem de prévia de link (Open Graph): o Satori monta o texto e o Sharp gera o PNG. */
import { readFileSync } from 'node:fs';
import satori from 'satori';
import sharp from 'sharp';
import tokens from '../../styles/tokens.css?raw';
import { arcos, eixos, lado, tracejado } from '../transferidor';
import { tamanho } from './endereco';

export interface Cartao {
  titulo: string;
  texto: string;
  /** Linha inferior: à esquerda, quem assina; à direita, o domínio. */
  assinatura: string;
  dominio: string;
  /** Cartão do Início: a frase-guia em destaque e a assinatura na cor da meta de carreira. */
  capa?: boolean;
}

const { largura, altura } = tamanho;
const margem = 72;
const larguraDoTexto = 800;

const cor = (nome: string) => {
  const valor = tokens.match(new RegExp(`--${nome}: (#[0-9a-f]{6});`))?.[1];
  if (!valor) throw new Error(`Cor --${nome} não encontrada em tokens.css`);
  return valor;
};

// O Satori não lê WOFF2, o formato usado no site: aqui vão as mesmas fontes em WOFF.
const fonte = (name: string, arquivo: string) => ({
  name,
  data: readFileSync(`src/assets/fonts/${arquivo}.woff`),
  style: 'normal' as const,
});
const fontes = [
  fonte('Spectral', 'spectral-latin-500-normal'),
  fonte('Plex Sans', 'ibm-plex-sans-latin-400-normal'),
  fonte('Plex Mono', 'ibm-plex-mono-latin-400-normal'),
];

const grade = (passo: number, traco: string) => {
  let d = '';
  for (let x = 0; x <= largura; x += passo) d += `M${x + 0.5} 0V${altura}`;
  for (let y = 0; y <= altura; y += passo) d += `M0 ${y + 0.5}H${largura}`;
  return `<path d="${d}" stroke="${traco}"/>`;
};

const escala = 0.84;
const fundo = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${largura}" height="${altura}" fill="none">
    <rect width="${largura}" height="${altura}" fill="${cor('marinho')}"/>
    ${grade(8, cor('grade'))}${grade(40, cor('marinho-claro'))}
    <g transform="translate(${largura - lado * escala} ${altura - lado * escala}) scale(${escala})"
      stroke="${cor('traco')}" stroke-width="1.5">
      <path d="${arcos}"/><path d="${eixos}" stroke-dasharray="${tracejado}"/>
    </g>
  </svg>`,
);

type Estilo = Record<string, string | number>;
const caixa = (style: Estilo, children: unknown) => ({
  type: 'div',
  props: { style: { display: 'flex', ...style }, children },
});

/** Títulos longos (até 70 caracteres) diminuem para caber em três linhas. */
const corpoDoTitulo = ({ length }: string) => (length <= 20 ? 100 : length <= 40 ? 76 : 60);

export async function desenhar({ titulo, texto, assinatura, dominio, capa }: Cartao) {
  const traco = cor('traco');
  const ponta = caixa({ width: 2, height: 20, background: traco }, undefined);

  const arvore = caixa(
    {
      boxSizing: 'border-box',
      flexDirection: 'column',
      justifyContent: 'space-between',
      width: larguraDoTexto + margem,
      height: altura,
      padding: `${margem}px 0 56px ${margem}px`,
      color: cor('branco'),
    },
    [
      caixa({ flexDirection: 'column' }, [
        caixa(
          {
            fontFamily: 'Spectral',
            fontSize: corpoDoTitulo(titulo),
            lineHeight: 1.1,
            letterSpacing: '-0.01em',
          },
          titulo,
        ),
        caixa(
          {
            marginTop: 28,
            maxWidth: 700,
            color: cor('neve'),
            fontFamily: capa ? 'Spectral' : 'Plex Sans',
            fontSize: capa ? 48 : 32,
            lineHeight: capa ? 1.25 : 1.4,
          },
          texto,
        ),
      ]),
      caixa({ flexDirection: 'column', width: 660 }, [
        // Linha de cota.
        caixa({ alignItems: 'center' }, [
          ponta,
          caixa({ flexGrow: 1, height: 2, background: traco }, undefined),
          ponta,
        ]),
        caixa(
          {
            justifyContent: 'space-between',
            marginTop: 14,
            color: cor('neve'),
            fontFamily: 'Plex Mono',
            fontSize: 26,
          },
          [caixa({ color: cor(capa ? 'meta' : 'neve') }, assinatura), caixa({}, dominio)],
        ),
      ]),
    ],
  );

  const svg = await satori(arvore as Parameters<typeof satori>[0], {
    width: largura,
    height: altura,
    fonts: fontes,
  });
  return sharp(fundo)
    .composite([{ input: Buffer.from(svg) }])
    .png({ palette: true })
    .toBuffer();
}
