/** Geometria do transferidor, usada no site e nas imagens de prévia. */
export const lado = 480;
export const raio = 440;

export const ponto = (graus: number, r: number) => {
  const rad = (graus * Math.PI) / 180;
  return [lado - r * Math.cos(rad), lado - r * Math.sin(rad)].map((n) => n.toFixed(2));
};

export const risco = (graus: number, de: number, ate: number) =>
  `M${ponto(graus, de).join(' ')}L${ponto(graus, ate).join(' ')}`;

const arco = (r: number) => `M${ponto(0, r).join(' ')}A${r} ${r} 0 0 1 ${ponto(180, r).join(' ')}`;

const tamanho = (g: number) => (g % 10 === 0 ? 24 : g % 5 === 0 ? 16 : 8);
const escala = Array.from({ length: 181 }, (_, g) => risco(g, raio - tamanho(g), raio)).join('');

export const arcos = arco(raio) + arco(raio - 64) + arco(120) + escala;
export const eixos = [30, 60, 90, 120, 150].map((g) => risco(g, 120, raio - 64)).join('');
export const tracejado = '12 4 2 4';
