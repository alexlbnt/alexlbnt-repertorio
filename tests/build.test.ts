// Confere o resultado do build: rode `npm run build` antes.
import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import config from '../astro.config';
import { site } from '../src/config/site';

const ler = (arquivo: string) => readFileSync(`dist/${arquivo}`, 'utf8');

describe('site gerado', () => {
  it.each(['index.html', '404.html'])('%s tem idioma, título e descrição', (arquivo) => {
    const html = ler(arquivo);
    expect(html).toContain('<html lang="pt-BR"');
    expect(html).toMatch(/<title>[^<]+<\/title>/);
    expect(html).toMatch(/<meta name="description" content="[^"]+"/);
  });

  it.each(['index.html', '404.html'])('%s segue a opção de indexação', (arquivo) => {
    expect(ler(arquivo).includes('content="noindex"')).toBe(!site.indexar);
  });

  it('usa o domínio do astro.config no canonical, menos na 404', () => {
    expect(ler('index.html')).toContain(`<link rel="canonical" href="${config.site}/"`);
    expect(ler('404.html')).not.toContain('rel="canonical"');
  });

  it('não publica a demonstração', () => {
    expect(existsSync('dist/demo')).toBe(false);
  });

  it.each(['index.html', '404.html'])('%s só tem links internos que existem', (arquivo) => {
    const links = [...ler(arquivo).matchAll(/href="(\/[^"#]*)"/g)].map(([, href]) => href!);
    expect(links.length).toBeGreaterThan(0);
    for (const href of links) {
      const destino = `dist${href}${href.endsWith('/') ? 'index.html' : ''}`;
      expect(existsSync(destino), href).toBe(true);
    }
  });

  it('é estático: leva os cabeçalhos e nenhum código de servidor', () => {
    expect(existsSync('dist/_headers')).toBe(true);
    expect(existsSync('dist/_worker.js')).toBe(false);
  });
});
