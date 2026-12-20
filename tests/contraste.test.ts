// Contraste WCAG 2.1 AA dos pares de cores usados, lidos direto dos tokens.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync('src/styles/tokens.css', 'utf8');
const cores = new Map(
  [...css.matchAll(/--([\w-]+):\s*#([\da-f]{6});/gi)].map(([, nome, hex]) => [nome, hex]),
);

const luminancia = (nome: string) => {
  const hex = cores.get(nome);
  if (!hex) throw new Error(`Cor sem token: ${nome}`);
  const canal = (i: number) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * canal(0) + 0.7152 * canal(2) + 0.0722 * canal(4);
};

const contraste = (a: string, b: string) => {
  const [x, y] = [luminancia(a), luminancia(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};

describe('contraste AA', () => {
  // O marinho-claro também é a linha mais clara da grade, que passa por trás do texto.
  it.each([
    ['branco', 'marinho'],
    ['branco', 'marinho-claro'],
    ['neve', 'marinho'],
    ['neve', 'marinho-claro'],
    ['meta', 'marinho'],
    ['meta', 'marinho-claro'],
    ['marinho', 'papel'],
    ['grafite', 'papel'],
    ['grafite-suave', 'papel'],
    ['link', 'papel'],
  ])('texto %s sobre %s: 4,5 ou mais', (texto, fundo) => {
    expect(contraste(texto, fundo)).toBeGreaterThanOrEqual(4.5);
  });

  it.each([
    ['traco', 'marinho'],
    ['traco-papel', 'papel'],
  ])('traço %s sobre %s: 3 ou mais', (traco, fundo) => {
    expect(contraste(traco, fundo)).toBeGreaterThanOrEqual(3);
  });
});
