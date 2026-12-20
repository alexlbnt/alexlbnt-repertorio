import type { APIRoute } from 'astro';

/** Gerado no build para o domínio continuar definido só no astro.config.ts. */
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site)}\n`);
