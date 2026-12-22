# Reestruturação em torno da liderança — plano de implementação

> Execução nativa (nesta sessão). **Sem commits**: o Alexandre revisa em `npm run dev` e decide.

**Objetivo:** reposicionar o site em torno da liderança já exercida, mantendo a identidade visual.

**Spec:** `docs/superpowers/specs/2026-12-22-reestruturacao-lideranca-design.md`

## Restrições globais

- Sem "meta", "quero ser", "me preparo para ser", "pequeno porte", nem contagem de implantações.
- Sem nomes de clientes/municípios. Liderança de equipe como prática, não cargo.
- Azul-claro (`--destaque` na capa) só sobre marinho. WCAG AA. `npm run verify` verde.
- Nenhum `git commit`/`git add`.

## Foco de revisão

- Nenhuma ocorrência de "meta"/"Gerente de Projetos"/"pequeno porte" em texto publicado (grep em `dist/`).
- Faixa de frentes legível de 320 px ao desktop.
- Card de caso com papel acima do título continua com o título como link principal (um link por card).
- Caso do RPPS em rascunho não aparece em `dist/`.
- Prévia do Início com a nova assinatura.

## Tarefas

### 1. Branch
- [ ] `git switch -c reestruturacao-lideranca`

### 2. Teste da linha do tempo (vermelho → verde)
- [ ] `tests/build.test.ts`: o teste passa a se chamar "mostra a linha do tempo na ordem, terminando no próximo passo" e espera `['Trabalho', 'Estudos', 'Formação em Projetos', 'Gestão de Projetos']`.
- [ ] Adicionar teste: o HTML do Início não contém "Minha meta" nem "pequeno porte"; contém a seção "Frentes de atuação".
- [ ] `LinhaDoTempo.astro`: primeiro trecho detalhe "Liderança de implantações, Folha e PC"; último `{ medida: 'próximo passo', titulo: 'Gestão de Projetos', destaque: true }`.

### 3. Início
- [ ] Novo `src/components/conteudo/Frentes.astro` (props `itens: { titulo: string; detalhe: string }[]`), grade de 1/2/4 colunas, traço fino, sem sombras.
- [ ] `index.astro`: capa com o resumo da spec; ações "Ver estudos de caso" (`/trabalho/`) e "Entrar em contato"; ordem capa → frentes → destaques → trajetória.

### 4. Card de caso
- [ ] `CardCaso.astro`: papel e período acima do título em `--fonte-cota`; resultado em destaque na coluna direita.

### 5. Trabalho, Sobre, casos, metadados
- [ ] `trabalho/index.astro`: abertura nova; seções Liderança (Quadro), Especialidade técnica, Estudos de caso.
- [ ] `sobre.astro`: textos da spec.
- [ ] `implantacao-1.mdx`: tirar "de pequeno porte".
- [ ] Novo `casos/implantacao-rpps.mdx` em rascunho com `TODO(alex)`.
- [ ] `site.ts` descrição; `paginas.ts` descrição de Trabalho; `og/[...slug].png.ts` assinatura "Líder de implantações · Centi".

### 6. Documentação
- [ ] `CLAUDE.md` §1, §6, §7; `docs/PLANO.md` páginas e pendências.

### 7. Verificação
- [ ] `npm run verify` verde; grep em `dist/` sem termos proibidos; `npm run dev` no ar para o Alexandre.
