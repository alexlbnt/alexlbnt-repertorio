import { z } from 'astro/zod';

const base = z.object({
  title: z.string().max(70),
  description: z.string().min(50).max(160),
  area: z.enum(['profissional', 'academico', 'criativo', 'pessoal']),
  /** Do caso, quando aconteceu; do projeto, quando começou. Ordena as listas. */
  date: z.coerce.date(),
  atualizado: z.coerce.date().optional(),
  /** Posição no Início. */
  destaque: z.number().int().min(1).max(3).optional(),
  tags: z.array(z.string()).default([]),
  links: z
    .object({
      repo: z.url().optional(),
      demo: z.url().optional(),
      externo: z.url().optional(),
      /** Links a mais, como um segundo repositório. */
      outros: z.array(z.object({ texto: z.string(), url: z.url() })).optional(),
    })
    .default({}),
  /** Só publica com `rascunho: false` escrito no arquivo. */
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
  /** Fixa o projeto no topo de Projetos, com card ampliado. Um por vez. */
  vitrine: z.boolean().default(false),
  /** Cliente real que usa o projeto. Com ele, o card abre a lista de Projetos, realçado. */
  cliente: z.string().optional(),
});

const nota = base.extend({ tipo: z.literal('nota') });

export const schema = z.discriminatedUnion('tipo', [caso, projeto, nota]);
