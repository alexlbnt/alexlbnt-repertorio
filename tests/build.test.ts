// Confere o resultado do build: rode `npm run build` antes.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import config from '../astro.config';
import { site } from '../src/config/site';

const ler = (arquivo: string) => readFileSync(`dist/${arquivo}`, 'utf8');
const listar = (pasta: string, extensao: string) =>
  readdirSync(pasta, { recursive: true, encoding: 'utf8' })
    .filter((arquivo) => arquivo.endsWith(extensao))
    .map((arquivo) => arquivo.replaceAll('\\', '/'));
const paginas = listar('dist', '.html');

describe('site gerado', () => {
  it.each(paginas)('%s tem idioma, título e descrição', (arquivo) => {
    const html = ler(arquivo);
    expect(html).toContain('<html lang="pt-BR"');
    expect(html).toMatch(/<title>[^<]+<\/title>/);
    expect(html).toMatch(/<meta name="description" content="[^"]+"/);
  });

  it.each(paginas)('%s segue a opção de indexação', (arquivo) => {
    expect(ler(arquivo).includes('content="noindex"')).toBe(!site.indexar);
  });

  it('usa o domínio do astro.config no canonical, menos na 404', () => {
    expect(ler('index.html')).toContain(`<link rel="canonical" href="${config.site}/"`);
    expect(ler('404.html')).not.toContain('rel="canonical"');
  });

  it('publica as páginas de Trabalho e Projetos, com os 5 projetos e seus links', () => {
    expect(paginas).toContain('trabalho/index.html');
    const html = ler('projetos/index.html');
    const links = [...html.matchAll(/<a [^>]*href="(https:[^"]+)"[^>]*data-link="(\w+)"/g)].map(
      ([, href, tipo]) => `${tipo} ${href}`,
    );
    expect(links.sort()).toEqual([
      'demo https://aurora-store-web.vercel.app',
      'demo https://sisifo-two.vercel.app',
      'repo https://github.com/alexlbnt/UpOn',
      'repo https://github.com/alexlbnt/aurora-store-web',
      'repo https://github.com/alexlbnt/hg-painel',
      'repo https://github.com/alexlbnt/painel-de-implantacao',
      'repo https://github.com/alexlbnt/sisifo',
    ]);
  });

  it('publica Início, Sobre e Contato, todos no menu', () => {
    for (const pagina of paginas) {
      for (const { href } of site.menu) expect(ler(pagina)).toContain(`href="${href}"`);
    }
    const contato = ler('contato/index.html').split('<main')[1]!.split('</main>')[0];
    const { email, linkedin, github } = site.contatos;
    for (const href of [`mailto:${email}`, linkedin, github]) {
      expect(contato).toContain(`href="${href}"`);
    }
  });

  it('mostra a linha do tempo na ordem, terminando na meta', () => {
    const titulos = [...ler('index.html').matchAll(/<p class="titulo"[^>]*>([^<]+)</g)].map(
      ([, titulo]) => titulo,
    );
    expect(titulos).toEqual(['Trabalho', 'Estudos', 'Formação em Projetos', 'Gerente de Projetos']);
  });

  it('não mostra TODO(alex) ao visitante', () => {
    for (const pagina of paginas) expect(ler(pagina)).not.toContain('TODO(alex)');
  });

  it('não publica rascunhos do repositório', () => {
    const pasta = 'src/content/repertorio';
    const rascunhos = listar(pasta, '.mdx').filter(
      (arquivo) => !/^rascunho: false$/m.test(readFileSync(`${pasta}/${arquivo}`, 'utf8')),
    );
    for (const arquivo of rascunhos) {
      const slug = arquivo.split('/').pop()!.replace('.mdx', '');
      for (const pagina of paginas) {
        expect(pagina).not.toContain(slug);
        expect(ler(pagina)).not.toContain(`/${slug}/`);
      }
    }
  });

  it('não publica a demonstração', () => {
    expect(existsSync('dist/demo')).toBe(false);
  });

  it.each(paginas)('%s só tem links internos que existem', (arquivo) => {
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
