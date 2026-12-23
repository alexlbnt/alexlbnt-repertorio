# alexlbnt-repertorio

Site pessoal de Alexandre Lopes (alexlbnt): o hub do meu repertório profissional,
acadêmico, criativo e pessoal. Este arquivo é a fonte oficial das decisões do projeto.
Leia-o inteiro antes de qualquer tarefa e mantenha-o atualizado quando uma decisão mudar.

---

## 1. Quem sou

- Alexandre Lopes (nick: **alexlbnt**). Não uso "Barreira" na marca.
- Analista de Sistemas na **Centi** (sistema de gestão pública), especialista em Folha de
  Pagamento (módulo FP) e Prestação de Contas (PC). Faço a parametrização das fórmulas C#
  dos eventos da folha, atuo no suporte e lidero implantações.
- Líder de Implantação (papel, não cargo) em prefeituras:
  coordenação de equipe, reuniões com secretários, contadores e prefeitos, acompanhamento dos
  departamentos e gestão da migração de dados. **O site não cita a quantidade de implantações**:
  diz que ele lidera implantações e usa os casos como exemplo (desde 2026-12-22).
- Na equipe de analistas, assume a liderança em entregas e momentos críticos (prática, não cargo
  formal). Coordenou cerca de 80 colegas no Meet Up 2026.
- Apresentador de lives de treinamento (CentiCast), como a do IRRF 2026 (vídeo público).
- Estudante de Ciência da Computação na PUC Goiás (formatura prevista em 2027).
- **Próximo passo: Gestão de Projetos.** O site apresenta isso como continuação natural da
  liderança que já exerce, nunca como "meta" ou desejo ("quero ser", "me preparo para").
  Formação em projetos: Scrum, Kanban e PMI
  (Google PM → PSM I → CAPM → PMP).
- Lado B: rock, Pink Floyd e MPB, motociclismo, cozinha italiana, RPG autoral
  (Honra & Egoísmo), Alexandre, o Grande, e os Templários.

## 2. Objetivo do site

1. Mostrar em 30 segundos quem sou, que já lidero e o que entrego; para onde vou (Gestão de
   Projetos) vem como próximo passo.
2. Publicar estudos de caso, projetos e textos com baixo esforço (publicar = escrever).
3. Servir de destino para a divulgação no LinkedIn (boa prévia de link em cada página).
4. Funcionar como hub dos meus outros projetos, sem reimplementá-los.

## 3. Público e estrutura em camadas

- **Público principal:** recrutadores e gestores (vagas de GP/PMO) e lideranças da Centi.
- **Público secundário:** quem quer me conhecer melhor.
- **Porta da frente (profissional):** direta, objetiva, focada em resultado.
- **Lado B (criativo e pessoal):** personalidade, sem disputar espaço com a porta da frente.

## 4. Stack e infraestrutura

- **Astro** + **TypeScript**, com **React** apenas nos componentes interativos (ilhas).
- Conteúdo em **MDX** via Content Collections do Astro, com schema validado (zod).
- **Site 100% estático**: sem adaptador de servidor.
- **Deploy: Cloudflare Workers (static assets)**, não Cloudflare Pages.
  - `wrangler.jsonc` com `assets.directory: "./dist"` e
    `assets.not_found_handling: "404-page"` (página `src/pages/404.astro`).
  - Build automático a partir do GitHub: build `npx astro build`, deploy `npx wrangler deploy`.
  - Pull requests geram um Preview no Workers Builds com `npx wrangler preview`, o que exige o
    bloco `"previews": {}` no `wrangler.jsonc` (desde 2026-12-22). O deploy da `main` não muda.
- **Domínio:** `alexlbnt.dev`, registrado na Name.com; o DNS deve ficar na Cloudflare.
  Configurado em um único lugar (`site` no `astro.config.ts`).
- **Repositório público.** TypeScript fixado em 6.x até o `@astrojs/check` aceitar o 7.
- React só é instalado quando surgir a primeira ilha interativa.
- Imagens **Open Graph geradas no build** (estilo blueprint), uma por página/conteúdo.
- Sitemap, RSS (só quando houver notas), meta tags e dados estruturados (JSON-LD `Person`).

## 5. Modelo de conteúdo

Uma coleção principal, com o campo `area` diferenciando os tipos de repertório.
O schema aprovado, que refina este esboço, está em `docs/PLANO.md`.

```ts
// esboço: refinar no planejamento
{
  title: string,
  description: string,          // usado em cards, SEO e Open Graph
  area: 'profissional' | 'academico' | 'criativo' | 'pessoal',
  tipo: 'caso' | 'projeto' | 'nota',
  date: Date,
  destaque?: boolean,           // aparece na página inicial
  tags?: string[],
  links?: { repo?: string; demo?: string; externo?: string },
  rascunho?: boolean,           // não publica quando true
}
```

Estudos de caso seguem a estrutura:
**contexto → desafio → meu papel → abordagem → resultado → aprendizado.**

## 6. Identidade visual

- Conceito: **planta técnica / blueprint**. O site é a "planta" do meu repertório.
- Cores: azul-marinho e branco, com **#343C3E**. **Nunca usar vermelho.**
- Elementos: grade de fundo, linhas de cota, transferidor, anotações técnicas
  (ex.: "DET. A"), traço fino.
- Tipografia: **serifada** para o nome e os títulos; sans ou mono legível para o texto
  e os detalhes técnicos.
- Marcas: selo **"A romano"** (A em capital romana na coroa de louros) como favicon e
  ícone, também no cabeçalho (com "alexlbnt" ao lado) e no carimbo do rodapé. Não repetir
  o selo no topo do Início (removido em 2026-12-20). O emblema "ALEXLBNT" (asas) foi
  descartado em 2026-12-20.
- Sem frase-guia: "Traduzir o técnico em valor para quem decide." foi removida do site em
  2026-12-22.
- Linha do tempo em forma de cota:
  Trabalho (Analista de Sistemas, Folha e implantações) → Estudos (Ciência da Computação,
  PUC Goiás) → Formação em Projetos (Scrum, Kanban e PMI) → **Próximo passo: Gestão de
  Projetos** (destaque em azul-claro).
- Os arquivos das marcas (SVG/PNG) serão adicionados por mim em `src/assets/brand/`.
  Até lá, use placeholders claramente marcados.
- Abordagem aprovada: **capa em marinho e leitura em papel claro**. Tokens em `docs/PLANO.md`.
- #343C3E só sobre fundo claro; azul-claro do destaque só sobre marinho (contraste AA).
- Visual sóbrio e elegante, sem cara de template.

## 7. Escopo do MVP (fechado)

| Página | Conteúdo |
|---|---|
| Início | Apresentação com foco em liderança, frentes de atuação, 3 destaques, linha do tempo em cota |
| Trabalho | Liderança, especialidade técnica e estudos de caso (implantações e a live CentiCast do IRRF 2026) |
| Projetos | Lista de cards com link para o repositório ou a demo (cliente real primeiro, com card realçado; depois em produção; depois em desenvolvimento), o projeto em vitrine (o Ezio, com página própria) em faixa marinho **depois da lista** e uma faixa de fechamento em papel com o GitHub e o contato |
| Sobre | Versão humana, formação com a trilha de certificações em cota, lado B em grade leve |
| Contato | "Aberto a oportunidades em gestão de projetos e PMO"; e-mail (com botão de copiar) e LinkedIn como ações principais, GitHub como secundário (endereços em `src/config/site.ts`) |

Trabalho, Sobre e as páginas de caso terminam numa faixa de fechamento (`Fechamento`) com o
contato; Projetos também, com o GitHub. Num caso, a decisão-chave vai em `<Decisao>` no MDX.

**Fora do MVP:** seção Criativo completa (Honra & Egoísmo, cardápio, música, moto; o cardápio
entra só como card de projeto, desde 2026-12-20),
seção Acadêmico (TCC de 2027 e trabalhos), notas/blog e página "Agora".
A arquitetura deve permitir adicioná-las sem refatoração.

Projetos que entram como cards/casos (hub, sem reimplementar): UpOn, hg-painel,
aurora-store-web (em produção na loja Aurora Sleepwear), sisifo, painel-de-implantacao (Marco),
**Ezio** (ecossistema: Ezio-Brain e ezio-site) e La cucina brasiliana (o cardápio, ligado à
"Cozinha" do Sobre). O Ezio é o projeto em vitrine: em faixa marinho depois da lista de Projetos (desde 2026-12-22,
para não emendar com o cabeçalho marinho), com página própria
(Sprint 6). Não entra nos destaques do Início.
Demos que podem ser divulgadas: Aurora, Sísifo, Ezio e La cucina brasiliana. Os demais apontam
para o repositório.

Destaques do Início: 1) uma implantação, 2) painel-de-implantacao, 3) live do IRRF 2026.

## 8. Requisitos não funcionais

- Responsivo (mobile first) e acessível: **WCAG 2.1 AA** (contraste, teclado, `alt`,
  foco visível, `prefers-reduced-motion`).
- Performance: Lighthouse ≥ 95 em todas as categorias; JS mínimo no cliente.
- Conteúdo em português (pt-BR). Estrutura pronta para inglês no futuro, sem implementar agora.
- Baixa manutenção: adicionar um caso ou projeto deve ser só criar um arquivo MDX.

## 9. Restrições de conteúdo (importante)

- A Centi autorizou citar o nome dela e publicar os casos.
- Estudos de caso da Centi sempre **anonimizados**: sem nomes de clientes ou municípios, sem porte
  do cliente ("pequeno porte"),
  sem dados de servidores, sem telas internas, sem detalhes de contrato.
- O repositório é público e `rascunho: true` não esconde o arquivo no GitHub. Texto ainda não
  anonimizado fica só em `rascunhos/` (ignorada pelo Git) e nunca é commitado.
- Certificações ainda não obtidas aparecem como "em curso" ou "planejada".
- Nada de informações financeiras pessoais ou dados sensíveis.
- Nunca inventar conteúdo sobre mim: onde faltar texto, use placeholders marcados
  com `TODO(alex)`.

## 10. Gestão do projeto

- O projeto é gerenciado como vitrine de GP: roadmap em sprints curtas, issues e board
  Kanban no GitHub Projects, `CHANGELOG.md` atualizado a cada entrega.
- Commits no padrão Conventional Commits.
- Uma branch por entrega, integrada à `main` por PR com merge commit. O GitHub apaga a branch
  remota após o merge (exclusão automática, desde 2026-12-22); a local sai com `git branch -d`.
- Plano, roadmap e situação das sprints em `docs/PLANO.md`. Uma sessão por sprint.
- Antes de concluir uma entrega: `npm run verify` (tipos, build e testes).

## 11. Como trabalhar comigo

1. **Planeje antes de codar.** Na primeira sessão, proponha: arquitetura, estrutura de
   pastas, schema das coleções, design tokens (cores, tipografia, espaçamento) e
   roadmap em sprints. **Não escreva código antes de eu aprovar o plano.**
2. Trabalhe em entregas pequenas e verificáveis; ao fim de cada uma, diga o que mudou
   e como testar.
3. Pergunte quando uma decisão for minha (conteúdo, identidade, escopo). Decida e
   explique quando for técnica e reversível.
4. Se algo neste arquivo conflitar com um pedido meu, aponte o conflito antes de seguir.
5. Atualize este `CLAUDE.md` quando uma decisão do projeto mudar.
