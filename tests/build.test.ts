// Confere o resultado do build: rode `npm run build` antes.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import sharp from 'sharp';
import { describe, expect, it } from 'vitest';
import config from '../astro.config';
import { paginas as fixas } from '../src/config/paginas';
import { site } from '../src/config/site';

const ler = (arquivo: string) => readFileSync(`dist/${arquivo}`, 'utf8');
const listar = (pasta: string, extensao: string) =>
  readdirSync(pasta, { recursive: true, encoding: 'utf8' })
    .filter((arquivo) => arquivo.endsWith(extensao))
    .map((arquivo) => arquivo.replaceAll('\\', '/'));
const paginas = listar('dist', '.html');
// A 404 não tem endereço próprio: fica sem canonical, sem prévia de link e fora do sitemap.
const comEndereco = paginas.filter((arquivo) => arquivo !== '404.html');
const enderecoDe = (arquivo: string) => `${config.site}/${arquivo.replace(/index\.html$/, '')}`;
const meta = (html: string, nome: string) =>
  html.match(new RegExp(`<meta (?:property|name)="${nome}" content="([^"]*)"`))?.[1];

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

  it('publica as páginas de Trabalho e Projetos, com os 7 projetos e seus links', () => {
    expect(paginas).toContain('trabalho/index.html');
    const html = ler('projetos/index.html');
    const links = [...html.matchAll(/<a [^>]*href="(https:[^"]+)"[^>]*data-link="(\w+)"/g)].map(
      ([, href, tipo]) => `${tipo} ${href}`,
    );
    expect(links.sort()).toEqual([
      'demo https://aurora-store-web.vercel.app',
      'demo https://ezio-assistente.vercel.app',
      'demo https://la-cucina-brasiliana.vercel.app',
      'demo https://sisifo-two.vercel.app',
      'repo https://github.com/alexlbnt/Ezio-Brain',
      'repo https://github.com/alexlbnt/UpOn',
      'repo https://github.com/alexlbnt/aurora-store-web',
      'repo https://github.com/alexlbnt/hg-painel',
      'repo https://github.com/alexlbnt/la-cucina-brasiliana',
      'repo https://github.com/alexlbnt/painel-de-implantacao',
      'repo https://github.com/alexlbnt/sisifo',
    ]);
  });

  it('lista os projetos com a Aurora à frente, depois os em produção e os em desenvolvimento', () => {
    const html = ler('projetos/index.html').split('<main')[1]!;
    const lista = html.slice(0, html.indexOf('id="vitrine"'));
    const titulos = [...lista.matchAll(/<h2 class="nome"[^>]*>([^<]+)</g)].map(([, t]) => t);
    expect(titulos).toEqual([
      'Aurora Store',
      'La cucina brasiliana',
      'Sísifo',
      'UpOn',
      'Marco, painel de implantação',
      'HG Painel',
    ]);
    expect(lista.indexOf('DET. A · Em uso pela Aurora Sleepwear')).toBeLessThan(
      lista.indexOf('Aurora Store'),
    );
  });

  it('mostra o Ezio na vitrine depois da lista e fecha a página com o convite ao GitHub', () => {
    const html = ler('projetos/index.html').split('<main')[1]!;
    const vitrine = html.indexOf('id="vitrine"');
    const fechamento = html.indexOf('id="fechamento"');
    expect(vitrine).toBeGreaterThan(html.indexOf('HG Painel'));
    expect(fechamento).toBeGreaterThan(vitrine);
    expect(html.slice(vitrine, fechamento)).toContain('href="/projetos/ezio/"');
    expect(html.slice(html.indexOf('HG Painel'), vitrine)).toContain(
      'DET. B · Projeto autoral em destaque',
    );
    expect(html.slice(fechamento)).toContain(`href="${site.contatos.github}"`);
    expect(html).not.toContain('Outros projetos');

    const ezio = ler('projetos/ezio/index.html');
    expect(ezio).toContain('href="https://github.com/alexlbnt/ezio-site"');
    for (const secao of ['Por que criei', 'Como funciona', 'A parte mais difícil', 'O que aprendi']) {
      expect(ezio).toContain(`>${secao}</h2>`);
    }
  });

  it('só dá página aos projetos com texto no MDX', () => {
    expect(listar('dist/projetos', '.html').sort()).toEqual(['ezio/index.html', 'index.html']);
  });

  it('liga a cozinha do Sobre ao cardápio', () => {
    expect(ler('sobre/index.html')).toContain('href="https://la-cucina-brasiliana.vercel.app"');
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

  it('mostra a linha do tempo na ordem, terminando no próximo passo', () => {
    const titulos = [...ler('index.html').matchAll(/<p class="titulo"[^>]*>([^<]+)</g)].map(
      ([, titulo]) => titulo,
    );
    expect(titulos).toEqual(['Trabalho', 'Estudos', 'Formação em Projetos', 'Gestão de Projetos']);
  });

  it('apresenta a liderança já exercida, sem falar em meta nem em porte de cliente', () => {
    expect(ler('index.html')).toContain('Frentes de atuação');
    expect(ler('trabalho/index.html')).toContain('Liderança');
    for (const pagina of paginas) {
      const html = ler(pagina);
      expect(html).not.toMatch(/minha meta|quero ser|me preparo para ser|pequeno porte/i);
      expect(html).not.toContain('Gerente de Projetos');
    }
  });

  it('fecha Trabalho, Sobre e os casos com o convite ao contato', () => {
    for (const pagina of ['trabalho/index.html', 'sobre/index.html', 'trabalho/implantacao-1/index.html']) {
      const html = ler(pagina);
      expect(html.slice(html.indexOf('id="fechamento"'))).toContain('href="/contato/"');
    }
  });

  it('destaca a decisão-chave no caso que a marca', () => {
    expect(ler('trabalho/implantacao-1/index.html')).toMatch(
      /aria-label="Decisão-chave"[\s\S]*segurar a virada/,
    );
  });

  it('abre o Contato dizendo que está aberto a oportunidades', () => {
    expect(ler('contato/index.html')).toContain('Aberto a oportunidades em gestão de projetos e PMO');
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

  it.each(comEndereco)('%s aponta para uma imagem de prévia própria, de 1200x630', async (arquivo) => {
    const html = ler(arquivo);
    const imagem = meta(html, 'og:image');
    expect(imagem).toMatch(new RegExp(`^${config.site}/og/.+\\.png$`));
    const { format, width, height } = await sharp(`dist${new URL(imagem!).pathname}`).metadata();
    expect({ format, width, height }).toEqual({ format: 'png', width: 1200, height: 630 });
    expect(meta(html, 'og:image:width')).toBe('1200');
    expect(meta(html, 'og:image:height')).toBe('630');
    expect(meta(html, 'og:image:alt')).toBeTruthy();
  });

  it.each(listar('dist', '.png').filter((png) => png.startsWith('og/')))(
    '%s mostra a assinatura dentro do quadro',
    async (png) => {
      const faixa = { left: 72, top: 500, width: 660, height: 100 };
      const { channels } = await sharp(await sharp(`dist/${png}`).extract(faixa).toBuffer()).stats();
      // O fundo, com a grade, não passa de 102 no canal azul.
      expect(channels[2]!.max).toBeGreaterThan(200);
    },
  );

  it('não repete nem gera imagem de prévia sem página', () => {
    const usadas = comEndereco.map((arquivo) => new URL(meta(ler(arquivo), 'og:image')!).pathname);
    expect(usadas.sort()).toEqual(listar('dist/og', '.png').map((png) => `/og/${png}`).sort());
  });

  it.each(comEndereco)('%s tem as meta tags da prévia de link', (arquivo) => {
    const html = ler(arquivo);
    expect(meta(html, 'og:url')).toBe(enderecoDe(arquivo));
    expect(html).toContain(`<link rel="canonical" href="${enderecoDe(arquivo)}"`);
    expect(meta(html, 'og:title')).toBe(html.match(/<title>([^<]+)</)![1]);
    expect(meta(html, 'og:description')).toBe(meta(html, 'description'));
    expect(meta(html, 'og:locale')).toBe('pt_BR');
    expect(meta(html, 'twitter:card')).toBe('summary_large_image');
  });

  it.each(Object.values(fixas))('$pagina tem descrição de 100 a 160 caracteres', ({ descricao }) => {
    // Abaixo de 100, o LinkedIn Post Inspector avisa; acima de 160, os buscadores cortam.
    expect(descricao.length).toBeGreaterThanOrEqual(100);
    expect(descricao.length).toBeLessThanOrEqual(160);
  });

  it('o sitemap lista todas as páginas com endereço, e só elas', () => {
    const locais = (arquivo: string) =>
      [...ler(arquivo).matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
    expect(locais('sitemap-index.xml')).toEqual([`${config.site}/sitemap-0.xml`]);
    expect(locais('sitemap-0.xml').sort()).toEqual(comEndereco.map(enderecoDe).sort());
    expect(ler('index.html')).toContain('<link rel="sitemap" href="/sitemap-index.xml"');
  });

  it('o robots.txt libera a leitura e aponta para o sitemap', () => {
    const robots = ler('robots.txt');
    expect(robots).toMatch(/^User-agent: \*\nAllow: \/$/m);
    expect(robots).not.toContain('Disallow');
    expect(robots).toContain(`Sitemap: ${config.site}/sitemap-index.xml`);
  });

  it.each(['index.html', 'sobre/index.html'])('%s descreve a pessoa em JSON-LD', (arquivo) => {
    const json = ler(arquivo).match(/<script type="application\/ld\+json">(.+?)<\/script>/s)?.[1];
    expect(JSON.parse(json ?? '{}')).toMatchObject({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: site.nome,
      url: `${config.site}/`,
      jobTitle: 'Analista de Sistemas',
      worksFor: { '@type': 'Organization', name: 'Centi' },
      sameAs: [site.contatos.linkedin, site.contatos.github],
    });
  });
});
