# Plano do projeto

Aprovado em 2026-12-20. As decisões gerais ficam no [CLAUDE.md](../CLAUDE.md); aqui estão o
detalhamento técnico e o andamento.

## Roadmap

| Sprint | Entregas | Pronto quando | Situação |
|---|---|---|---|
| 0. Fundação | Git, Astro, TypeScript, CI, wrangler, changelog, deploy | Um push na `main` publica; rota inexistente devolve a 404; CI verde | No GitHub, com CI verde; falta conectar à Cloudflare |
| 1. Identidade | Tokens, fontes, layout, elementos blueprint | Visual aprovado no celular e no desktop; contraste AA; navegação por teclado | Concluída |
| 2. Conteúdo | Schema, validações, Trabalho, página de caso, Projetos | Criar um MDX basta para publicar; conteúdo inválido quebra o build; rascunho não sai no site | A fazer |
| 3. Páginas | Início, linha do tempo, Sobre, Contato | Rotas navegáveis de 320 px ao desktop; destaques vêm do conteúdo | A fazer |
| 4. Divulgação | Open Graph, sitemap, JSON-LD, meta tags | Prévia validada no LinkedIn Post Inspector; dados estruturados válidos | A fazer |
| 5. Lançamento | Textos finais, marcas, domínio, auditoria | Nenhum `TODO(alex)`; casos revisados; Lighthouse ≥ 95; `noindex` removido; versão 1.0.0 | A fazer |

## Pendências do Alexandre

- Conectar o repositório à Cloudflare. DNS do `alexlbnt.dev` já delegado; a rota entra no
  `wrangler.jsonc` quando a zona estiver ativa.
- Link do vídeo da live do IRRF 2026 (Sprint 2).
- Textos dos três casos, já anonimizados (Sprints 2 a 5).
- Foto para o Sobre: usar ou não (Sprint 3).
- Arquivos do selo e do emblema, de preferência em SVG (Sprint 5).

## Arquitetura

```text
src/
├─ content.config.ts         # schema das coleções
├─ content/repertorio/       # casos/*.mdx e projetos/*.mdx
├─ assets/brand/             # marcas; placeholders sinalizados até chegarem
├─ assets/fonts/             # fontes versionadas, usadas no site e no Open Graph
├─ config/site.ts            # nome, frase-guia, menu, contatos, indexação
├─ demo/                     # demonstração da identidade; só em `npm run dev`
├─ lib/repertorio.ts         # filtra rascunhos, ordena, monta URLs
├─ lib/revisao.ts            # data do último commit, usada no carimbo
├─ lib/og/                   # modelo das imagens Open Graph
├─ styles/                   # tokens.css e global.css
├─ components/blueprint/     # Grade, LinhaDeCota, Transferidor, Prancha, Carimbo
├─ components/conteudo/      # CardCaso, CardProjeto, FichaTecnica
├─ components/layout/        # Cabecalho, Rodape, Seo
├─ layouts/                  # Base e Caso
└─ pages/                    # rotas, 404 e og/[...slug].png.ts
```

CSS próprio com variáveis, sem Tailwind. Seções futuras são páginas novas que filtram a mesma
coleção.

## Schema (Sprint 2)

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
link; `TODO(alex)` gera aviso até a Sprint 5 e bloqueia o build depois.

## Design tokens (Sprint 1)

| Token | Cor | Uso | Contraste |
|---|---|---|---|
| `marinho` | `#12294B` | Capa, cabeçalho, rodapé; títulos no papel | 14,5 com branco |
| `marinho-claro` | `#1B3A66` | Painéis sobre a capa | 11,4 com branco |
| `neve` | `#C3D0E2` | Texto secundário no marinho | 9,3 |
| `traco` | `#6F8FB8` | Linhas e cotas no marinho; nunca texto pequeno | 4,4 |
| `meta` | `#8CC8F2` | Meta de carreira e foco no marinho | 8,1 |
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

Ao criar uma página do menu, marque `pronta: true` em `src/config/site.ts`: até lá, ela não
aparece no menu em produção.

| Rota | Conteúdo | Componentes |
|---|---|---|
| `/` | Apresentação, meta, frase-guia, 3 destaques, linha do tempo | `Capa`, `Transferidor`, `CardCaso`, `CardProjeto`, `LinhaDoTempo` |
| `/trabalho/` | Atuação e lista de casos | `CardCaso` |
| `/trabalho/[slug]/` | Caso completo | `FichaTecnica`, `CorpoMdx`, `ProximoCaso` |
| `/projetos/` | 5 cards para o repositório ou a demo | `CardProjeto`, `Status` |
| `/sobre/` | Versão humana e lado B | `Retrato` (opcional), `LadoB` |
| `/contato/` | LinkedIn, GitHub e e-mail, sem formulário | `ListaContatos` |
| `/404` | Caminho de volta | `Transferidor` |

A linha do tempo mantém a ordem do CLAUDE.md e indica o estado de cada trecho: "atual",
"até 2027", "em curso" e "meta".

## Open Graph (Sprint 4)

Rota estática `/og/[...slug].png`: Satori monta o desenho e Sharp converte para PNG de
1200×630. Uma imagem por página e por caso (8 no MVP). O CI confere se cada página aponta para
uma imagem existente, com URL absoluta e dimensões corretas.
