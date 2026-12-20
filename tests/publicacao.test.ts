// Prova, com builds de verdade numa cópia do projeto, o que publica e o que quebra o build.
import { execFile } from 'node:child_process';
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { afterAll, beforeAll, describe, it } from 'vitest';

// Dentro do projeto, para as cópias acharem o node_modules dele.
const pasta = resolve('.teste-build');
const apagar = () => rmSync(pasta, { recursive: true, force: true, maxRetries: 5 });

const copiar = () => {
  const copia = mkdtempSync(join(pasta, 'site-'));
  for (const item of ['src', 'public', 'astro.config.ts', 'package.json', 'tsconfig.json']) {
    cpSync(item, join(copia, item), { recursive: true });
  }
  return copia;
};

const escrever = (copia: string, arquivo: string, texto: string) => {
  const destino = join(copia, 'src/content/repertorio', arquivo);
  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, texto);
};

/** Simula o site antes (`false`) ou depois (`true`) do lançamento, seja qual for o valor atual. */
const definirIndexacao = (copia: string, indexar: boolean) => {
  const config = join(copia, 'src/config/site.ts');
  const texto = readFileSync(config, 'utf8');
  const novo = texto.replace(/indexar: (true|false)/, `indexar: ${indexar}`);
  if (!novo.includes(`indexar: ${indexar}`)) throw new Error('Opção `indexar` não encontrada');
  writeFileSync(config, novo);
};

// `DEV` no ambiente não pode fazer o build se comportar como desenvolvimento.
const construir = (copia: string) =>
  new Promise<{ falhou: boolean; saida: string }>((pronto) => {
    execFile(
      process.execPath,
      [resolve('node_modules/astro/bin/astro.mjs'), 'build'],
      { cwd: copia, env: { ...process.env, NODE_ENV: 'production', DEV: '1' } },
      (erro, stdout, stderr) => pronto({ falhou: erro !== null, saida: stdout + stderr }),
    );
  });

const publicado = (copia: string) =>
  readdirSync(join(copia, 'dist'), { recursive: true, withFileTypes: true })
    .filter((f) => f.isFile())
    .map((f) => join(f.parentPath, f.name))
    .map((f) => `${f}\n${readFileSync(f, 'utf8')}`)
    .join('\n');

const secoes = ['Contexto', 'Desafio', 'Meu papel', 'Abordagem', 'Resultado', 'Aprendizado'];
const caso = (titulo: string, rascunho: boolean, extra = '') => `---
tipo: caso
title: ${titulo}
description: Descrição de ${titulo} com mais de cinquenta caracteres, como o schema exige.
area: profissional
date: 2026-01-02
papel: Papel
periodo: '2026'
resultado: Resultado
anonimizado: true
rascunho: ${rascunho}
${extra}---

${secoes.map((s) => `## ${s}\n\nTexto de ${titulo}.`).join('\n\n')}
`;

describe.concurrent('publicação', { timeout: 120_000 }, () => {
  beforeAll(() => {
    apagar();
    mkdirSync(pasta);
  });
  afterAll(apagar);

  it('criar um MDX basta para publicar, e rascunho não deixa rastro', async ({ expect }) => {
    const copia = copiar();
    escrever(copia, 'casos/caso-publicado.mdx', caso('CASO-PUBLICADO', false));
    escrever(copia, 'casos/caso-rascunho.mdx', caso('CASO-RASCUNHO', true));
    // Sem o campo `rascunho`, também não publica.
    escrever(copia, 'casos/caso-sem-campo.mdx', caso('CASO-SEM-CAMPO', true).replace('rascunho: true\n', ''));
    escrever(
      copia,
      'projetos/projeto-rascunho.mdx',
      `---
tipo: projeto
title: PROJETO-RASCUNHO
description: Descrição de projeto com mais de cinquenta caracteres, como o schema exige.
area: profissional
date: 2026-01-02
status: pausado
stack: [Astro]
---
`,
    );

    const { falhou, saida } = await construir(copia);
    expect(falhou, saida).toBe(false);
    expect(existsSync(join(copia, 'dist/trabalho/caso-publicado/index.html'))).toBe(true);

    const lista = readFileSync(join(copia, 'dist/trabalho/index.html'), 'utf8');
    expect(lista).toContain('href="/trabalho/caso-publicado/"');

    // O caso publicado ganha imagem e entra no sitemap. A conferência abaixo, que olha nomes e
    // conteúdo de todos os arquivos, garante que o rascunho não aparece em nenhum dos dois.
    expect(existsSync(join(copia, 'dist/og/trabalho/caso-publicado.png'))).toBe(true);
    const sitemap = readFileSync(join(copia, 'dist/sitemap-0.xml'), 'utf8');
    expect(sitemap).toContain('/trabalho/caso-publicado/</loc>');
    expect(publicado(copia).match(/(caso|projeto)-(rascunho|sem-campo)/gi)).toBeNull();
  });

  it('os destaques do Início vêm do conteúdo publicado, na ordem do campo', async ({ expect }) => {
    const copia = copiar();
    rmSync(join(copia, 'src/content/repertorio'), { recursive: true });
    escrever(copia, 'casos/terceiro.mdx', caso('TERCEIRO', false, 'destaque: 3\n'));
    escrever(copia, 'casos/primeiro.mdx', caso('PRIMEIRO', false, 'destaque: 1\n'));
    escrever(copia, 'casos/segundo.mdx', caso('SEGUNDO', true, 'destaque: 2\n'));
    escrever(copia, 'casos/comum.mdx', caso('COMUM', false));
    const { falhou, saida } = await construir(copia);
    expect(falhou, saida).toBe(false);
    const inicio = readFileSync(join(copia, 'dist/index.html'), 'utf8');
    const links = [...inicio.matchAll(/href="\/trabalho\/([\w-]+)\/"/g)].map(([, slug]) => slug);
    expect(links).toEqual(['primeiro', 'terceiro']);
  });

  it('pendência numa página avisa antes do lançamento e bloqueia depois', async ({ expect }) => {
    const copia = copiar();
    writeFileSync(
      join(copia, 'src/pages/pendente.astro'),
      `---\nimport Pendencia from '../components/conteudo/Pendencia.astro';\n---\n<Pendencia texto="FALTA-TEXTO" />\n`,
    );
    definirIndexacao(copia, false);
    const antes = await construir(copia);
    expect(antes.falhou, antes.saida).toBe(false);
    expect(antes.saida).toContain('/pendente/: TODO(alex): FALTA-TEXTO');
    expect(publicado(copia)).not.toContain('FALTA-TEXTO');

    // Só a página de teste fica pendente, para o resultado não depender das outras.
    rmSync(join(copia, 'src/pages/sobre.astro'));
    definirIndexacao(copia, true);
    const depois = await construir(copia);
    expect(depois.falhou).toBe(true);
    expect(depois.saida).toContain('FALTA-TEXTO');
  });

  it('frontmatter inválido quebra o build, mesmo em rascunho', async ({ expect }) => {
    const copia = copiar();
    escrever(copia, 'casos/invalido.mdx', caso('INVALIDO', true).replace('anonimizado: true', 'anonimizado: false'));
    const { falhou, saida } = await construir(copia);
    expect(falhou).toBe(true);
    expect(saida).toContain('casos/invalido');
    expect(saida).toContain('anonimizado');
  });

  it('caso publicado sem uma das seções quebra o build', async ({ expect }) => {
    const copia = copiar();
    escrever(copia, 'casos/incompleto.mdx', caso('INCOMPLETO', false).replace('## Desafio', '## Outra'));
    const { falhou, saida } = await construir(copia);
    expect(falhou).toBe(true);
    expect(saida).toContain('casos/incompleto');
    expect(saida).toContain('Desafio');
  });

  it('TODO(alex) em conteúdo publicado avisa, sem quebrar o build antes do lançamento', async ({ expect }) => {
    const copia = copiar();
    escrever(copia, 'casos/pendente.mdx', caso('PENDENTE', false, '# TODO(alex): conferir a data\n'));
    definirIndexacao(copia, false);
    const { falhou, saida } = await construir(copia);
    expect(falhou, saida).toBe(false);
    expect(saida).toMatch(/casos\/pendente.*TODO\(alex\)/);
  });
});
