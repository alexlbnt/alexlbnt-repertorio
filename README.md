# alexlbnt-repertorio

Site pessoal de Alexandre Lopes (alexlbnt): repertório profissional, acadêmico, criativo e
pessoal. Em construção.

Astro, TypeScript e MDX, 100% estático, publicado na Cloudflare Workers.

## Como rodar

Requer Node 24 (veja `.nvmrc`).

```bash
npm install
npm run dev       # desenvolvimento
npm run verify    # tipos, build e testes
npm run preview   # site gerado, servido como na Cloudflare (rode o build antes)
```

Com o `npm run dev`, a demonstração da identidade visual fica em `/demo/identidade/`. Ela não
entra no site publicado.

## Documentação

- [Plano e roadmap](docs/PLANO.md)
- [Decisões do projeto](CLAUDE.md)
- [Changelog](CHANGELOG.md)
