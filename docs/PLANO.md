# Plano do projeto

Aprovado em 2026-12-20. As decisões gerais ficam no [CLAUDE.md](../CLAUDE.md); aqui estão o
detalhamento técnico e o andamento.

## Roadmap

| Sprint | Entregas | Pronto quando | Situação |
|---|---|---|---|
| 0. Fundação | Git, Astro, TypeScript, CI, wrangler, changelog, deploy | Um push na `main` publica; rota inexistente devolve a 404; CI verde | Concluída: CI verde e deploy automático pela Cloudflare |
| 1. Identidade | Tokens, fontes, layout, elementos blueprint | Visual aprovado no celular e no desktop; contraste AA; navegação por teclado | Concluída |
| 2. Conteúdo | Schema, validações, Trabalho, página de caso, Projetos | Criar um MDX basta para publicar; conteúdo inválido quebra o build; rascunho não sai no site | Concluída; os três casos seguem em rascunho |
| 3. Páginas | Início, linha do tempo, Sobre, Contato | Rotas navegáveis de 320 px ao desktop; destaques vêm do conteúdo | Concluída; o Início mostra 1 dos 3 destaques até os casos saírem do rascunho |
| 4. Divulgação | Open Graph, sitemap, JSON-LD, meta tags | Prévia validada no LinkedIn Post Inspector; dados estruturados válidos | Concluída |
| 5. Lançamento | Textos finais, marcas, domínio, auditoria | Nenhum `TODO(alex)`; casos revisados; Lighthouse ≥ 95; `noindex` removido; versão 1.0.0 | Concluída: 1.0.0 no ar, com 2 dos 3 casos; a segunda implantação segue em rascunho |
| 6. Ezio e cardápio | Projeto com página própria, vitrine em Projetos, página do Ezio com diagrama e desenho do relógio, card do La cucina brasiliana, link no Sobre | Ezio no topo de Projetos e em `/projetos/ezio/`; 7 projetos; prévia de link própria; versão 1.1.0 | Concluída |

## Pendências do Alexandre

- Segunda implantação: escrever as seções Desafio e Abordagem; depois, `rascunho: false`.
- Foto para o Sobre, tratada em monocromático azul-marinho: enviar o arquivo.
- Implantação no RPPS: virada concluída. O caso está em rascunho (`casos/implantacao-rpps.mdx`),
  com `TODO(alex)` nas seções; sem datas exatas nem detalhes do prédio. O site não cita a
  quantidade de implantações.

## Arquitetura

```text
src/
├─ content.config.ts         # coleção de conteúdo
├─ content/repertorio/       # casos/*.mdx e projetos/*.mdx
├─ assets/brand/             # selo "A romano" em SVG (favicon, cabeçalho e carimbo)
├─ assets/fonts/             # fontes versionadas, usadas no site e no Open Graph
├─ config/paginas.ts         # título e descrição das páginas fixas
├─ config/site.ts            # nome, descrição, menu, contatos, indexação
├─ demo/                     # demonstração da identidade; só em `npm run dev`
├─ lib/repertorio.ts         # filtra rascunhos, valida, ordena, monta URLs
├─ lib/schema.ts             # campos de casos, projetos e notas
├─ lib/validacao.ts          # regras do conteúdo publicado
├─ lib/revisao.ts            # data do último commit, usada no carimbo
├─ lib/og/                   # modelo das imagens Open Graph
├─ lib/transferidor.ts       # geometria do transferidor, no site e no Open Graph
├─ styles/                   # tokens.css e global.css
├─ components/blueprint/     # Grade, LinhaDeCota, Transferidor, Prancha, Carimbo
├─ components/conteudo/      # Abertura, Lista, CardCaso, CardProjeto, FichaTecnica, LinhaDoTempo,
│                           # Quadro, Rascunho, Pendencia, VitrineProjeto, Frentes, Status,
│                           # Fechamento, Decisao, Notas
├─ components/ilustracoes/   # desenhos de um projeto: EcossistemaEzio, RelogioEzio e o detalhe
├─ components/layout/        # Cabecalho, Rodape, Seo
├─ layouts/                  # Base, Leitura (ficha ao lado) e, sobre ela, Caso e Projeto
└─ pages/                    # rotas, 404, robots.txt.ts e og/[...slug].png.ts
```

CSS próprio com variáveis, sem Tailwind. Seções futuras são páginas novas que filtram a mesma
coleção.

### Deploy (Workers Builds)

| Branch | Build | Deploy | Resultado |
|---|---|---|---|
| `main` (produção) | `npm run build` | `npx wrangler deploy` | Publica em `alexlbnt.dev` |
| Demais (pull requests) | `npm run build` | `npx wrangler preview` | Preview com URL própria; não toca a produção |

O `wrangler preview` (beta aberto) exige o bloco `"previews": {}` no `wrangler.jsonc`; sem ele, o
check "Workers Builds" falhava em todo PR (#8 a #11). O bloco fica vazio: o preview herda assets e
compatibilidade do topo do arquivo. Corrigido em 2026-12-22.

## Schema (Sprint 2)

O código vigente está em `src/lib/schema.ts`; a coleção, em `src/content.config.ts`.

```ts
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const base = z.object({
  title: z.string().max(70),
  description: z.string().min(50).max(160),
  area: z.enum(['profissional', 'academico', 'criativo', 'pessoal']),
  date: z.coerce.date(),
  atualizado: z.coerce.date().optional(),
  destaque: z.number().int().min(1).max(3).optional(), // posição no Início
  tags: z.array(z.string()).default([]),
  links: z.object({
    repo: z.url().optional(),
    demo: z.url().optional(),
    externo: z.url().optional(),
    outros: z.array(z.object({ texto: z.string(), url: z.url() })).optional(), // Sprint 6
  }).default({}),
  rascunho: z.boolean().default(true),
});

const caso = base.extend({
  tipo: z.literal('caso'),
  papel: z.string(),
  periodo: z.string(),
  resultado: z.string().max(140),
  anonimizado: z.literal(true),
});

const projeto = base.extend({
  tipo: z.literal('projeto'),
  status: z.enum(['em-desenvolvimento', 'em-producao', 'pausado', 'concluido']),
  stack: z.array(z.string()).min(1),
  vitrine: z.boolean().default(false), // Sprint 6: faixa em destaque em Projetos (depois da lista desde 2026-12-22)
  cliente: z.string().optional(), // projeto em uso por cliente real: abre a lista, realçado
});

const nota = base.extend({ tipo: z.literal('nota') });

export const collections = {
  repertorio: defineCollection({
    loader: glob({ base: './src/content/repertorio', pattern: '**/*.mdx' }),
    schema: z.discriminatedUnion('tipo', [caso, projeto, nota]),
  }),
};
```

Validações do conteúdo publicado: posição de destaque sem repetição; todo caso com as seções
contexto, desafio, meu papel, abordagem, resultado e aprendizado; todo projeto com ao menos um
link; no máximo um projeto em vitrine; `TODO(alex)` em conteúdo publicado bloqueia o build desde a 1.0.0 (`indexar: true` em
`src/config/site.ts`); em rascunho, não. O schema vale também para rascunhos.

Os rascunhos aparecem, sinalizados, só em `npm run dev`. Em `date`, o projeto usa o dia do
primeiro commit.

Projeto com texto no corpo do MDX ganha página em `/projetos/[slug]/`, com ficha técnica e
prévia de link próprias (Sprint 6); sem texto, é só card. Não há seções obrigatórias: cada
projeto conta a própria história. Os desenhos de um projeto ficam em `components/ilustracoes/`
e são importados pelo MDX.

## Design tokens (Sprint 1)

| Token | Cor | Uso | Contraste |
|---|---|---|---|
| `marinho` | `#12294B` | Capa, cabeçalho, rodapé; títulos no papel | 14,5 com branco |
| `marinho-claro` | `#1B3A66` | Painéis sobre a capa | 11,4 com branco |
| `neve` | `#C3D0E2` | Texto secundário no marinho | 9,3 |
| `traco` | `#6F8FB8` | Linhas e cotas no marinho; nunca texto pequeno | 4,4 |
| `meta` | `#8CC8F2` | Próximo passo da trajetória e foco no marinho | 8,1 |
| `papel` | `#F3F6FA` | Fundo de leitura | – |
| `grafite` | `#343C3E` | Texto principal no papel | 10,4 |
| `grafite-suave` | `#5A6669` | Texto secundário no papel | 5,5 |
| `link` | `#1F5FA8` | Links e foco no papel | 5,9 |
| `traco-papel` | `#7488A3` | Linhas no papel | 3,3 |
| `grade` | `#162F54` | Linha fina da grade; a de 40 px usa o `marinho-claro` | decorativo |

- **Tipografia:** Spectral no nome e nos títulos, IBM Plex Sans no texto, IBM Plex Mono só em
  cotas e carimbo (todas OFL).
- **Escala:** 14, 16, 18, 22, 28, 36 e 56 px, fluida nos títulos; linhas de até 70 caracteres.
- **Espaçamento:** 4, 8, 16, 24, 32, 48, 64 e 96 px; conteúdo de até 1120 px.
- **Forma:** cantos retos, traços de 1 e 1,5 px, sem sombras.
- **Linha de cota:** elemento principal, usado na linha do tempo (horizontal no desktop,
  vertical no celular). Desenha-se uma vez e respeita `prefers-reduced-motion`.
- **Grade:** módulos de 8 e 40 px, só em áreas marinho, bem discreta.
- **Transferidor:** arco parcial na capa e na 404.
- **Carimbo:** rodapé em forma de selo de prancha, com página, autor e data de revisão reais
  (a do último commit do site).
- **"DET. A":** só quando identifica um destaque.

## Páginas

Toda página fixa tem título e descrição em `src/config/paginas.ts`; a imagem de prévia sai dali.
Ao criar uma página do menu, marque `pronta: true` em `src/config/site.ts`: até lá, ela não
aparece no menu em produção.

| Rota | Conteúdo | Componentes |
|---|---|---|
| `/` | Apresentação com foco em liderança, frentes de atuação, 3 destaques, linha do tempo | `Prancha`, `Frentes`, `Lista`, `CardCaso`, `CardProjeto`, `LinhaDoTempo` |
| `/trabalho/` | 01 Liderança, 02 Especialidade técnica, 03 Estudos de caso e fechamento | `Abertura`, `Quadro`, `Frentes`, `Lista`, `CardCaso`, `Fechamento` |
| `/trabalho/[slug]/` | Caso completo, com a decisão-chave destacada e fechamento | `FichaTecnica`, `Decisao`, `Fechamento` e layout `Caso`, com o próximo caso |
| `/projetos/` | 6 cards (cliente real, em produção, em desenvolvimento), vitrine do Ezio e fechamento com GitHub e contato | `Abertura`, `Lista`, `CardProjeto`, `Status`, `VitrineProjeto` |
| `/projetos/[slug]/` | Projeto com página: hoje, só o Ezio | `FichaTecnica` e layout `Projeto` |
| `/sobre/` | Versão humana, formação com trilha em cota, lado B e fechamento | `Abertura`, `Quadro`, `LinhaDeCota`, `Notas`, `Fechamento` |
| `/contato/` | E-mail e LinkedIn como ações principais, GitHub secundário, sem formulário; script mínimo para copiar o e-mail | `Abertura` |
| `/404` | Caminho de volta | `Transferidor` |

A linha do tempo mantém a ordem do CLAUDE.md e indica o estado de cada trecho: "atual",
"até 2027", "em curso" e "próximo passo".

O Início mostra só os destaques já publicados, na ordem do campo `destaque`. Com um só, o título
fica no singular e sem "DET. A"; sem nenhum, a seção some. Rascunho nunca vira card vazio.

Texto que falta numa página usa `<Pendencia texto="..." />`: aparece em `npm run dev`, avisa no
build e o bloqueia quando `indexar` virar `true`.

## Open Graph (Sprint 4)

Rota estática `/og/[...slug].png`: Satori monta o texto e Sharp junta o fundo e gera o PNG de
1200×630. Uma imagem por página, por caso e por projeto com página (desde a Sprint 6). A 404 não
tem endereço próprio, então fica sem prévia e fora do sitemap. O Satori não lê WOFF2: por isso as
três fontes usadas na imagem também estão versionadas em WOFF. O CI confere se cada página aponta para
uma imagem existente, com URL absoluta e dimensões corretas.
