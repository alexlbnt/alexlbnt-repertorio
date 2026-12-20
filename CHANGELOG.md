# Changelog

Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/), com
[versionamento semântico](https://semver.org/lang/pt-BR/).

## [Não lançado]

### Adicionado

- Campo `cliente` nos projetos: projeto em uso por cliente real abre a lista de Projetos, com
  traço grosso à esquerda, título maior e a anotação "DET. B · Em uso pela …". A Aurora Store
  (Aurora Sleepwear) é o primeiro.

## [1.1.0] - 2026-12-20

Sprint 6: Ezio e cardápio.

### Adicionado

- Ezio em vitrine no topo de Projetos, com o desenho do relógio, e página própria em
  `/projetos/ezio/`: por que criei, trajetória em cota, diagrama do ecossistema (serviços, PC e
  relógio), o relógio com as peças numeradas, a parte mais difícil e o que aprendi.
- La cucina brasiliana, o cardápio, como card de projeto; a "Cozinha" do Sobre leva a ele.
- Projeto com texto no MDX ganha página, ficha técnica e prévia de link próprias.
- Campos `vitrine` (um projeto por vez) e `links.outros`, para um segundo repositório.

### Alterado

- Casos e projetos compartilham o layout `Leitura`; a ficha técnica recebe as linhas prontas.
- A página Projetos passou para `src/pages/projetos/index.astro`.

### Removido

- Selo repetido no topo do Início; a marca continua no cabeçalho, no favicon e no carimbo.

## [1.0.0] - 2026-12-20

Sprint 5: lançamento.

### Adicionado

- Texto do Sobre: a chegada à Centi, a meta de Gerente de Projetos e uma frase para cada item do
  lado B.
- Estudos de caso publicados: a live CentiCast do IRRF 2026 e a primeira implantação, anonimizada.
- Selo "A romano" em SVG no favicon, no cabeçalho, no Início e no carimbo, no lugar das marcas
  provisórias.
- `robots.txt` gerado no build, com o endereço do sitemap.

### Alterado

- O site passa a ser indexado: sem `noindex`, e `TODO(alex)` em conteúdo publicado ou em página
  quebra o build.
- O emblema "ALEXLBNT" foi descartado; o cabeçalho usa o selo com o nome "alexlbnt".
- Descrições do Início e de Contato com mais de 100 caracteres, como o LinkedIn recomenda.
- Testes de publicação definem a indexação de cada cópia, sem depender do valor atual.

### Verificado

- Lighthouse 100 em desempenho, acessibilidade, boas práticas e SEO; axe sem violações WCAG 2.1 AA
  em 320, 768 e 1280 px; foco visível em todos os links.

## [0.5.0] - 2026-12-20

Sprint 4: divulgação.

### Adicionado

- Imagem de prévia de link (Open Graph) para cada página e cada caso, gerada no build em estilo
  blueprint, com 1200x630.
- Meta tags de prévia de link em todas as páginas, menos na 404.
- Sitemap com as páginas publicadas.
- Dados estruturados (JSON-LD `Person`) no Início e no Sobre.
- Testes das imagens, das meta tags, do sitemap e dos dados estruturados, inclusive com rascunhos.

### Alterado

- Títulos e descrições das páginas fixas ficam em `src/config/paginas.ts`.

## [0.4.0] - 2026-12-20

Sprint 3: páginas.

### Adicionado

- Início com apresentação, meta, linha do tempo em cota e destaques vindos do conteúdo.
- Página Sobre, com a formação, a situação de cada certificação e o lado B.
- Página Contato, com LinkedIn, e-mail e GitHub.
- Sobre e Contato no menu em produção.
- Texto pendente em página aparece só em `npm run dev`; no build avisa e, quando o site for
  indexável, bloqueia.
- Testes dos destaques, da linha do tempo, dos contatos e das pendências.

### Corrigido

- A linha de cota não se redesenha mais ao girar ou redimensionar a tela.
- A capa não espreme mais o texto em tablets.

## [0.3.0] - 2026-12-20

Sprint 2: conteúdo.

### Adicionado

- Conteúdo em MDX, com schema validado para casos, projetos e notas.
- Validações que quebram o build: destaque repetido, caso sem uma das seis seções e projeto sem
  link. `TODO(alex)` em conteúdo publicado avisa e, quando o site for indexável, bloqueia.
- Página Trabalho, com a atuação e os estudos de caso, e página de caso com ficha técnica.
- Página Projetos, com UpOn, HG Painel, Aurora, Sísifo e o painel de implantação.
- Três casos em rascunho, com perguntas para orientar a escrita.
- Rascunhos visíveis e sinalizados só em `npm run dev`.
- Testes que geram o site de verdade para provar o que publica e o que quebra o build.
- Domínio `alexlbnt.dev` ligado ao Worker, com deploy automático a partir da `main`.

### Corrigido

- Uma variável de ambiente `DEV` não faz mais o build se comportar como desenvolvimento.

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
