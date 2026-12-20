# alexlbnt-repertorio

Site pessoal de Alexandre Lopes (alexlbnt): repertório profissional, acadêmico, criativo e
pessoal. No ar em [alexlbnt.dev](https://alexlbnt.dev).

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

## Como publicar conteúdo

Crie um arquivo `.mdx` em `src/content/repertorio/casos/` ou `projetos/`, seguindo um dos que já
existem. Ele só vai para o site com `rascunho: false`. O build falha e cita o arquivo quando algo
está inválido. Um projeto com texto no corpo do MDX ganha página própria, como o
`projetos/ezio.mdx`; sem texto, aparece só como card.

Este repositório é público: rascunho também fica visível no GitHub. Texto ainda não anonimizado
fica em `rascunhos/`, que o Git ignora.

## Documentação

- [Plano e roadmap](docs/PLANO.md)
- [Decisões do projeto](CLAUDE.md)
- [Changelog](CHANGELOG.md)
