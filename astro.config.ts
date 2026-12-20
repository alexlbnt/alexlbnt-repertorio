import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import type { AstroIntegration } from 'astro';
import { defineConfig, fontProviders } from 'astro/config';

/** Páginas de demonstração: existem em `npm run dev` e nunca entram no build. */
const demonstracao: AstroIntegration = {
  name: 'demonstracao',
  hooks: {
    'astro:config:setup': ({ command, injectRoute }) => {
      if (command !== 'dev') return;
      injectRoute({
        pattern: '/demo/identidade',
        entrypoint: new URL('./src/demo/identidade.astro', import.meta.url),
      });
    },
  },
};

/**
 * Diz ao site se é `npm run dev`, pelo comando do Astro. O `import.meta.env.DEV` não serve para
 * esconder rascunhos: uma variável de ambiente `DEV` qualquer o torna verdadeiro no build.
 */
const modo: AstroIntegration = {
  name: 'modo',
  hooks: {
    'astro:config:setup': ({ command, updateConfig }) => {
      updateConfig({
        vite: { define: { __DESENVOLVIMENTO__: JSON.stringify(command === 'dev') } },
      });
    },
  },
};

const fonte = (arquivo: string, weight: number) => ({
  weight,
  style: 'normal' as const,
  src: [`./src/assets/fonts/${arquivo}.woff2`] as [string],
});

export default defineConfig({
  // Único lugar do domínio.
  site: 'https://alexlbnt.dev',
  output: 'static',
  // Combina com html_handling "auto-trailing-slash" do wrangler.jsonc.
  trailingSlash: 'always',
  integrations: [mdx(), sitemap(), modo, demonstracao],
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Spectral',
      cssVariable: '--fonte-titulo',
      fallbacks: ['Georgia', 'serif'],
      options: { variants: [fonte('spectral-latin-500-normal', 500)] },
    },
    {
      provider: fontProviders.local(),
      name: 'IBM Plex Sans',
      cssVariable: '--fonte-texto',
      fallbacks: ['Arial', 'sans-serif'],
      options: {
        variants: [
          fonte('ibm-plex-sans-latin-400-normal', 400),
          fonte('ibm-plex-sans-latin-600-normal', 600),
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'IBM Plex Mono',
      cssVariable: '--fonte-cota',
      fallbacks: ['Courier New', 'monospace'],
      options: { variants: [fonte('ibm-plex-mono-latin-400-normal', 400)] },
    },
  ],
});
