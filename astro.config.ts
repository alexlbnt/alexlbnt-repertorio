import { defineConfig } from 'astro/config';

export default defineConfig({
  // Único lugar do domínio. TODO(alex): confirmar a extensão antes do lançamento.
  site: 'https://alexlbnt.com.br',
  output: 'static',
  // Combina com html_handling "auto-trailing-slash" do wrangler.jsonc.
  trailingSlash: 'always',
});
