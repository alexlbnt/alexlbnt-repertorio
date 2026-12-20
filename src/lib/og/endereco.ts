export const tamanho = { largura: 1200, altura: 630 };

/** Nome da imagem de uma página: `/` vira `inicio` e `/trabalho/caso/` vira `trabalho/caso`. */
export const nomeDaImagem = (caminho: string) => caminho.replace(/^\/|\/$/g, '') || 'inicio';
