/** Acesso ao conteúdo: as páginas leem por aqui, nunca direto da coleção. */
import { readFileSync } from 'node:fs';
import { getCollection, type CollectionEntry } from 'astro:content';
import { site } from '../config/site';
import { validar } from './validacao';

type Item = CollectionEntry<'repertorio'>;
type DoTipo<T extends Item['data']['tipo']> = Item & { data: Extract<Item['data'], { tipo: T }> };
export type Caso = DoTipo<'caso'>;
export type Projeto = DoTipo<'projeto'>;

async function carregar(): Promise<Item[]> {
  const todos = await getCollection('repertorio');
  const publicados = todos.filter(({ data }) => !data.rascunho);

  const { erros, avisos } = validar(
    publicados.map(({ id, data, body = '', filePath }) => ({
      id,
      data,
      body,
      fonte: filePath ? readFileSync(filePath, 'utf8') : body,
    })),
    { bloquearPendencias: site.indexar },
  );
  for (const aviso of avisos) console.warn(`[conteúdo] ${aviso}`);
  if (erros.length) throw new Error(`Conteúdo inválido:\n- ${erros.join('\n- ')}`);

  // Em desenvolvimento, os rascunhos aparecem sinalizados, para revisar antes de publicar.
  return (__DESENVOLVIMENTO__ ? todos : publicados).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id),
  );
}

// No build, o conteúdo não muda: carrega e valida uma vez só.
let noBuild: Promise<Item[]> | undefined;
const repertorio = () => (__DESENVOLVIMENTO__ ? carregar() : (noBuild ??= carregar()));

export const ehCaso = (item: Item): item is Caso => item.data.tipo === 'caso';
export const ehProjeto = (item: Item): item is Projeto => item.data.tipo === 'projeto';

export const listarCasos = async () => (await repertorio()).filter(ehCaso);

export const listarProjetos = async () => (await repertorio()).filter(ehProjeto);

/** Até 3 itens do Início, na ordem do campo `destaque`. Rascunhos só entram em desenvolvimento. */
export const listarDestaques = async () =>
  (await repertorio())
    .filter((item): item is Caso | Projeto => !!item.data.destaque && (ehCaso(item) || ehProjeto(item)))
    .sort((a, b) => a.data.destaque! - b.data.destaque!);

/** `casos/minha-implantacao` vira `minha-implantacao`. */
export const slugDe = ({ id }: Item) => id.split('/').pop()!;
export const urlDoCaso = (caso: Caso) => `/trabalho/${slugDe(caso)}/`;

/** Projeto com texto no corpo do MDX ganha página própria; sem texto, é só card. */
export const temPagina = ({ body = '' }: Projeto) =>
  body.replace(/\{\/\*[\s\S]*?\*\/\}/g, '').trim().length > 0;
export const urlDoProjeto = (projeto: Projeto) => `/projetos/${slugDe(projeto)}/`;
export const listarProjetosComPagina = async () => (await listarProjetos()).filter(temPagina);

export const textoDoStatus: Record<Projeto['data']['status'], string> = {
  'em-desenvolvimento': 'Em desenvolvimento',
  'em-producao': 'Em produção',
  pausado: 'Pausado',
  concluido: 'Concluído',
};
