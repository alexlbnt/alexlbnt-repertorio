import type { APIRoute, GetStaticPaths } from 'astro';
import { paginas } from '../../config/paginas';
import { site } from '../../config/site';
import { nomeDaImagem } from '../../lib/og/endereco';
import { desenhar, type Cartao } from '../../lib/og/imagem';
import {
  listarCasos,
  listarProjetosComPagina,
  urlDoCaso,
  urlDoProjeto,
} from '../../lib/repertorio';

type Conteudo = Omit<Cartao, 'dominio'>;

export const getStaticPaths = (async () => {
  const { inicio, ...demais } = paginas;
  const cartoes: [caminho: string, cartao: Conteudo][] = [
    [
      inicio.caminho,
      {
        titulo: site.nome,
        texto: 'Lidero implantações de sistemas de gestão pública.',
        assinatura: 'Analista de Sistemas · Centi',
        capa: true,
      },
    ],
    ...Object.values(demais).map(({ caminho, pagina, descricao }): [string, Conteudo] => [
      caminho,
      { titulo: pagina, texto: descricao, assinatura: site.nome },
    ]),
    ...(await listarCasos()).map((caso): [string, Conteudo] => [
      urlDoCaso(caso),
      { titulo: caso.data.title, texto: caso.data.description, assinatura: site.nome },
    ]),
    ...(await listarProjetosComPagina()).map((projeto): [string, Conteudo] => [
      urlDoProjeto(projeto),
      { titulo: projeto.data.title, texto: projeto.data.description, assinatura: site.nome },
    ]),
  ];
  return cartoes.map(([caminho, cartao]) => ({
    params: { slug: nomeDaImagem(caminho) },
    props: cartao,
  }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<Conteudo> = async ({ props, site: endereco }) =>
  new Response(new Uint8Array(await desenhar({ ...props, dominio: endereco!.host })), {
    headers: { 'Content-Type': 'image/png' },
  });
