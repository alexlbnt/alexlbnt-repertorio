/** Regras do conteúdo publicado que o schema, por olhar um arquivo de cada vez, não cobre. */
import type { z } from 'astro/zod';
import type { schema } from './schema';

export interface Publicado {
  id: string;
  data: z.infer<typeof schema>;
  /** MDX sem o frontmatter. */
  body: string;
  /** Arquivo inteiro, com o frontmatter e os comentários dele. */
  fonte: string;
}

const SECOES = ['Contexto', 'Desafio', 'Meu papel', 'Abordagem', 'Resultado', 'Aprendizado'];

/** Títulos de nível 2 que têm algum texto, sem contar comentários. */
function secoesEscritas(body: string): string[] {
  return body
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
    .split(/^## +/m)
    .slice(1)
    .map((secao) => secao.split(/\r?\n/))
    .filter(([, ...texto]) => texto.join('').trim())
    .map(([titulo]) => titulo!.trim());
}

export function validar(itens: Publicado[], { bloquearPendencias }: { bloquearPendencias: boolean }) {
  const erros: string[] = [];
  const avisos: string[] = [];
  const destaques = new Map<number, string>();
  let vitrine: string | undefined;

  for (const { id, data, body, fonte } of itens) {
    if (data.destaque) {
      const outro = destaques.get(data.destaque);
      if (outro) erros.push(`${id}: destaque ${data.destaque} já usado em ${outro}`);
      else destaques.set(data.destaque, id);
    }

    if (data.tipo === 'caso') {
      const escritas = secoesEscritas(body);
      const faltam = SECOES.filter((secao) => !escritas.includes(secao));
      if (faltam.length) erros.push(`${id}: seções ausentes ou vazias: ${faltam.join(', ')}`);
    }

    if (data.tipo === 'projeto' && !Object.values(data.links).some(Boolean)) {
      erros.push(`${id}: projeto sem link`);
    }

    if (data.tipo === 'projeto' && data.vitrine) {
      if (vitrine) erros.push(`${id}: vitrine já usada em ${vitrine}`);
      else vitrine = id;
    }

    if (fonte.includes('TODO(alex)')) {
      (bloquearPendencias ? erros : avisos).push(`${id}: ainda tem TODO(alex)`);
    }
  }

  return { erros, avisos };
}
