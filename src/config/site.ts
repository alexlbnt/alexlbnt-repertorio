export const site = {
  nome: 'Alexandre Lopes',
  marca: 'alexlbnt',
  idioma: 'pt-BR',
  descricao:
    'Analista de Sistemas na Centi, especialista em Folha de Pagamento e líder em duas implantações, a caminho da gerência de projetos.',
  fraseGuia: 'Traduzir o técnico em valor para quem decide.',
  contatos: {
    email: 'alexlbnt23@gmail.com',
    linkedin: 'https://www.linkedin.com/in/alexandre-lopes-97352b287/',
    github: 'https://github.com/alexlbnt',
  },
  // Em produção, só aparecem no menu as páginas com `pronta: true`.
  menu: [
    { texto: 'Trabalho', href: '/trabalho/', pronta: true },
    { texto: 'Projetos', href: '/projetos/', pronta: true },
    { texto: 'Sobre', href: '/sobre/', pronta: true },
    { texto: 'Contato', href: '/contato/', pronta: true },
  ],
  // Ligado no lançamento (1.0.0). Com true, TODO(alex) em conteúdo publicado ou em página quebra o build.
  indexar: true,
} as const;
