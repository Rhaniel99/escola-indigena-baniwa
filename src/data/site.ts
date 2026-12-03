export const site = {
  nome: 'Escola Indígena Baniwa e Coripaco Pamáali',
  nomeCurto: 'Escola Pamáali',
  regiao: 'Médio Rio Içana · AM',
  territorio: 'Terra Indígena Alto Rio Negro',
  descricao:
    'Escola criada pelas comunidades Baniwa e Coripaco no Médio Rio Içana (AM), com ensino fundamental e médio em regime de alternância.',
  contato: {
    email: 'pamaali@oibi.org.br',
    telefone: '(97) 0000-0000',
    localizacao: 'Terra Indígena Alto Rio Negro, Médio Rio Içana, São Gabriel da Cachoeira (AM)',
    /**
     * Endereço do serviço que recebe o formulário de contato (Formspree, Web3Forms...).
     * Vazio: o formulário abre o e-mail da pessoa com a mensagem já preenchida.
     * Exemplo com Formspree: 'https://formspree.io/f/abcdwxyz'
     */
    formulario: '' as string,
  },
  parceiros: [
    'OIBI (Organização Indígena da Bacia do Içana)',
    'Instituto Socioambiental (ISA)',
    'FOIRN',
    'ACEP',
  ],
} as const;

