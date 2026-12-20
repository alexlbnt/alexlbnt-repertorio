import { defineConfig } from 'astro/config';

export default defineConfig({
  // Único lugar do domínio.
  site: 'https://alexlbnt.dev',
  output: 'static',
  // Combina com html_handling "auto-trailing-slash" do wrangler.jsonc.
  trailingSlash: 'always',
});
