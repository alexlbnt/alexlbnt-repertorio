import { describe, expect, it } from 'vitest';
import { schema } from '../src/lib/schema';
import { validar, type Publicado } from '../src/lib/validacao';

const secoes = ['Contexto', 'Desafio', 'Meu papel', 'Abordagem', 'Resultado', 'Aprendizado'];
const corpo = secoes.map((s) => `## ${s}\n\nTexto da seção.`).join('\n\n');

const base = {
  title: 'Título de teste',
  description: 'Descrição de teste com mais de cinquenta caracteres, como o schema exige.',
  area: 'profissional',
  date: '2026-01-02',
};
const caso = {
  ...base,
  tipo: 'caso',
  papel: 'Papel',
  periodo: '2026',
  resultado: 'Resultado',
  anonimizado: true,
};
const projeto = {
  ...base,
  tipo: 'projeto',
  status: 'em-producao',
  stack: ['Astro'],
  links: { repo: 'https://example.com/repo' },
};

const item = (dados: object, body = corpo, id = 'casos/teste'): Publicado => ({
  id,
  data: schema.parse(dados),
  body,
  fonte: body,
});
const erros = (...itens: Publicado[]) => validar(itens, { bloquearPendencias: false }).erros;

describe('schema', () => {
  it('aceita caso, projeto e nota válidos', () => {
    for (const dados of [caso, projeto, { ...base, tipo: 'nota' }]) {
      expect(schema.safeParse(dados).success).toBe(true);
    }
  });

  it('trata como rascunho o que não diz o contrário', () => {
    expect(schema.parse(caso).rascunho).toBe(true);
  });

  it.each([
    ['descrição curta', { ...caso, description: 'Curta' }],
    ['área desconhecida', { ...caso, area: 'outra' }],
    ['tipo desconhecido', { ...caso, tipo: 'outro' }],
    ['caso não anonimizado', { ...caso, anonimizado: false }],
    ['caso sem resultado', { ...caso, resultado: undefined }],
    ['destaque fora de 1 a 3', { ...caso, destaque: 4 }],
    ['projeto sem stack', { ...projeto, stack: [] }],
    ['link que não é URL', { ...projeto, links: { repo: 'meu-repo' } }],
    ['link extra sem texto', { ...projeto, links: { outros: [{ url: 'https://example.com' }] } }],
  ])('recusa %s', (_, dados) => {
    expect(schema.safeParse(dados).success).toBe(false);
  });
});

describe('validações do conteúdo publicado', () => {
  it('não aponta nada em conteúdo completo', () => {
    const itens = [item(caso), item(projeto, '', 'projetos/teste')];
    expect(validar(itens, { bloquearPendencias: true })).toEqual({ erros: [], avisos: [] });
  });

  it('recusa posição de destaque repetida e cita os dois arquivos', () => {
    const [erro, ...resto] = erros(
      item({ ...caso, destaque: 1 }, corpo, 'casos/a'),
      item({ ...caso, destaque: 1 }, corpo, 'casos/b'),
    );
    expect(erro).toContain('casos/a');
    expect(erro).toContain('casos/b');
    expect(resto).toEqual([]);
  });

  it.each(secoes)('recusa caso sem a seção %s', (secao) => {
    const [erro] = erros(item(caso, corpo.replace(`## ${secao}`, '## Outra')));
    expect(erro).toContain('casos/teste');
    expect(erro).toContain(secao);
  });

  it('recusa seção que só tem comentário', () => {
    const vazia = corpo.replace('## Desafio\n\nTexto da seção.', '## Desafio\n\n{/* pergunta */}');
    expect(erros(item(caso, vazia))).toEqual([expect.stringContaining('Desafio')]);
  });

  it('aceita arquivo com quebras de linha do Windows', () => {
    expect(erros(item(caso, corpo.replaceAll('\n', '\r\n')))).toEqual([]);
  });

  it('recusa projeto sem link', () => {
    const [erro] = erros(item({ ...projeto, links: {} }, '', 'projetos/teste'));
    expect(erro).toContain('projetos/teste');
  });

  it('recusa duas vitrines e cita os dois arquivos', () => {
    const [erro, ...resto] = erros(
      item({ ...projeto, vitrine: true }, '', 'projetos/a'),
      item({ ...projeto, vitrine: true }, '', 'projetos/b'),
    );
    expect(erro).toContain('projetos/a');
    expect(erro).toContain('projetos/b');
    expect(resto).toEqual([]);
  });

  it('TODO(alex) avisa antes do lançamento e bloqueia depois', () => {
    const pendente = { ...item(caso), fonte: 'title: x # TODO(alex): rever' };
    const antes = validar([pendente], { bloquearPendencias: false });
    expect(antes.erros).toEqual([]);
    expect(antes.avisos).toEqual([expect.stringContaining('casos/teste')]);

    const depois = validar([pendente], { bloquearPendencias: true });
    expect(depois.erros).toEqual([expect.stringContaining('casos/teste')]);
    expect(depois.avisos).toEqual([]);
  });
});
