# Changelog

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/), com
[versionamento semântico](https://semver.org/lang/pt-BR/).

## [Não lançado]

### Adicionado

- Domínio `alexlbnt.dev` ligado ao Worker, com deploy automático a partir da `main`.

## [0.2.0] - 2026-12-20

Sprint 1: identidade visual.

### Adicionado

- Design tokens de cor, tipografia e espaçamento, com superfícies em marinho e em papel.
- Fontes Spectral, IBM Plex Sans e IBM Plex Mono versionadas no repositório (licença OFL).
- Cabeçalho com menu, que em produção só mostra as páginas prontas, e atalho para o conteúdo.
- Rodapé em forma de carimbo, com página, autor, data de revisão e contatos.
- Elementos blueprint: grade, linha de cota e transferidor.
- Marcas provisórias sinalizadas em `src/assets/brand/`.
- Demonstração da identidade em `/demo/identidade/`, só em desenvolvimento.
- Testes de contraste AA, de links internos e de ausência da demonstração no build.

### Alterado

- Página inicial provisória e 404 com a nova identidade.

## [0.1.0] - 2026-12-20

Sprint 0: fundação.

### Adicionado

- Projeto Astro estático com TypeScript, página inicial provisória e página 404.
- Configuração da Cloudflare Workers (static assets) e cabeçalhos de segurança.
- Testes sobre o site gerado e CI no GitHub Actions.
- `noindex` em todas as páginas até o lançamento.
- Plano do projeto em `docs/PLANO.md`.
