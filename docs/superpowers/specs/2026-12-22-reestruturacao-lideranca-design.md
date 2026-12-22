# Reestruturação em torno da liderança

Data: 2026-12-22. Situação: aguardando aprovação do desenho. Nada é commitado até o Alexandre
aprovar o resultado rodando localmente.

## Por quê

Quem acessa o site (recrutadores, gestores, liderança da Centi) precisa sair com a impressão de
um profissional sênior e de um líder que **já lidera**. Hoje o site fala como quem deseja chegar
lá: "Minha meta é ser Gerente de Projetos", "me preparo para ser", "pequeno porte". A gestão de
projetos passa a ser apresentada como o próximo passo natural de quem já conduz implantações e
equipes.

## Objetivos

- Em 30 segundos no Início, ficar claro: lidera implantações de gestão pública, conduz equipes e
  clientes de alto nível (prefeitos, secretários, contadores), domina a parte técnica (Folha, PC).
- Provas antes de adjetivos: escopo, papéis e casos com resultado à frente.
- Gestão de projetos como direção ("próximo passo"), nunca como desejo ("meta", "quero ser").

## Não objetivos

- Mudar a identidade visual (planta técnica, cores, fontes, tokens). Decidido: fica como está.
- Criar páginas novas no menu.
- Mexer em Projetos (Ezio, Aurora etc.) além do que a mudança de texto exigir.

## Anti-objetivos (seria fracasso mesmo funcionando)

- Inventar cargo, número ou fato. "Líder de grupo" não é cargo oficial: a liderança aparece como
  prática ("assumo a liderança em entregas e momentos críticos"), não como título.
- Citar quantidade de implantações ("três"). O texto diz que ele lidera implantações e os casos
  servem de exemplo.
- Identificar clientes: nada de nomes de municípios, porte ou datas exatas.
- Tom inflado ou de autoajuda. Sóbrio, direto, focado em resultado.

## Restrições

- `CLAUDE.md` §8 e §9: WCAG 2.1 AA, Lighthouse ≥ 95, anonimização, `TODO(alex)` onde faltar texto.
- `npm run verify` precisa passar antes de mostrar o resultado.
- Fluxo combinado: branch nova `reestruturacao-lideranca` a partir da `aurora-em-destaque`,
  **sem commit**. O Alexandre revê em `npm run dev`. Aprovado: commit quando ele pedir.
  Reprovado: `git restore` + remoção dos arquivos novos, e partimos para o plano A (retoque).

## Abordagens consideradas

- **A) Retoque:** só reescrever texto e reordenar o Início. Pouco risco, mas mantém a lógica de
  portfólio de analista. Fica como plano de volta caso o B não agrade.
- **B) Reestruturar em torno da liderança:** escolhida. Único caminho que muda a primeira
  impressão.
- **C) Página "Liderança" separada:** descartada; esconde a mensagem principal numa página que
  nem todo visitante abre e repete o conteúdo de Trabalho.

## O que muda

### Início (`src/pages/index.astro`)

Nova ordem: **capa → frentes de atuação → destaques → trajetória.** Provas antes da trajetória.

1. **Capa (Prancha):** nome, frase-guia e um resumo de liderança no lugar de "Minha meta é...":
   > Analista de Sistemas na Centi, especialista em Folha de Pagamento e Prestação de Contas.
   > Lidero implantações do sistema de gestão pública em prefeituras e na previdência municipal:
   > coordeno a equipe, conduzo as reuniões com prefeitos, secretários e contadores e respondo
   > pela migração de dados até a virada.

   Ações: "Ver estudos de caso" (principal) e "Entrar em contato".
2. **Frentes de atuação** (nova faixa, componente novo `Frentes.astro`, quatro itens em grade):
   - Liderança de implantação: equipe, cronograma, ordem dos departamentos e decisão da virada.
   - Relação com quem decide: prefeitos, secretários e contadores.
   - Migração de dados: folha conferida servidor a servidor antes de virar.
   - Treinamento: lives CentiCast para clientes, como a do IRRF 2026.
3. **Destaques:** os mesmos três do `CLAUDE.md` (implantação, painel-de-implantacao, live IRRF).
4. **Trajetória:** o último trecho deixa de ser "meta / Gerente de Projetos" e passa a
   **"próximo passo / Gestão de Projetos"**, ainda em destaque azul-claro sobre marinho. O
   primeiro trecho vira "Liderança de implantações, Folha e PC".

### Card de caso (`CardCaso.astro`)

Papel e resultado ganham peso: o papel sobe para cima do título (em mono, como anotação técnica)
e o resultado vira a coluna da direita em destaque. A descrição continua abaixo do título.

### Trabalho (`src/pages/trabalho/index.astro`)

Abertura: "Lidero implantações de sistemas de gestão pública e sou especialista em Folha de
Pagamento e Prestação de Contas na Centi." Depois:

1. **Liderança** (novo, usa `Quadro`):
   - Implantações: líder em prefeituras e na previdência municipal; uma nova implantação, de
     prefeitura e previdência, está em andamento.
   - Equipe de analistas: assumo a liderança em entregas e momentos críticos, sem ser cargo formal.
   - Meet Up 2026: coordenação de cerca de 80 colegas.
2. **Especialidade técnica:** fórmulas C# dos eventos da folha, suporte, lives CentiCast.
3. **Estudos de caso** (como hoje).

### Casos

- `implantacao-1.mdx`: sai "de pequeno porte" do título, da descrição e do texto. Slug mantido.
- `implantacao-2.mdx`: sem mudança (segue em rascunho).
- Novo `implantacao-rpps.mdx`, **em rascunho**, anonimizado, com as seis seções e `TODO(alex)`
  onde faltar texto. Só aparece em `npm run dev`; o Alexandre escreve e publica depois.

### Sobre (`src/pages/sobre.astro`)

- Abertura: "...trabalho com sistemas de gestão pública, lidero implantações e estudo Ciência da
  Computação." Sai "me preparo para ser Gerente de Projetos".
- "No trabalho": o parágrafo "Quero ser Gerente de Projetos porque..." vira "O que me move é
  conduzir: levantar requisitos, alinhar quem decide com quem faz e levar o projeto até o fim.
  Faço isso nas implantações que lidero, na equipe de analistas e fiz na coordenação de cerca de
  80 colegas no Meet Up 2026. A gestão de projetos é o próximo passo natural desse caminho."
- Formação e lado B: sem mudança de texto.

### Metadados e prévia

- `site.descricao`: "Analista de Sistemas na Centi, especialista em Folha de Pagamento e líder de
  implantações de sistemas de gestão pública." (sai "duas" e "a caminho da gerência").
- Imagem de prévia do Início: assinatura "Meta: Gerente de Projetos" vira
  "Líder de implantações · Centi".
- Descrição de Trabalho em `paginas.ts`: incluir liderança.

### Documentação e testes

- `CLAUDE.md`: §1 (meta → próximo passo; liderança de equipe como prática; sem contagem de
  implantações), §6 (linha do tempo termina em "Próximo passo"), §7 (Início com frentes de
  atuação).
- `docs/PLANO.md`: tabela de páginas e pendências (RPPS vira caso em rascunho).
- `tests/build.test.ts`: o teste da linha do tempo passa a esperar "Gestão de Projetos" no fim.

## O que fica com o construtor

- Detalhes de espaçamento, tamanhos e responsivo da faixa de frentes, dentro dos tokens.
- Ajuste fino da redação, sem mudar fatos nem tom.
