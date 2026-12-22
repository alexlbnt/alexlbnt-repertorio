import { site } from './site';

/**
 * Título e descrição das páginas fixas. Alimentam o <head>, o carimbo e a imagem de prévia, que é
 * gerada para cada item daqui. Os casos usam o próprio frontmatter.
 */
export const paginas = {
  inicio: {
    caminho: '/',
    titulo: `${site.nome} (${site.marca})`,
    pagina: 'Início',
    descricao: site.descricao,
  },
  trabalho: {
    caminho: '/trabalho/',
    titulo: `Trabalho | ${site.nome}`,
    pagina: 'Trabalho',
    descricao:
      'Liderança de implantações de sistemas de gestão pública e estudos de caso de Alexandre Lopes em folha de pagamento e prestação de contas.',
  },
  projetos: {
    caminho: '/projetos/',
    titulo: `Projetos | ${site.nome}`,
    pagina: 'Projetos',
    descricao:
      'Projetos de software de Alexandre Lopes, com as tecnologias usadas e os links para os repositórios e as demos.',
  },
  sobre: {
    caminho: '/sobre/',
    titulo: `Sobre | ${site.nome}`,
    pagina: 'Sobre',
    descricao:
      'Quem é Alexandre Lopes: o trabalho na Centi, a formação em computação e em projetos, e o lado B, com música, moto, cozinha e RPG.',
  },
  contato: {
    caminho: '/contato/',
    titulo: `Contato | ${site.nome}`,
    pagina: 'Contato',
    descricao:
      'Canais de contato de Alexandre Lopes: LinkedIn e e-mail para conversar, e GitHub para ver o código dos projetos.',
  },
} as const;
