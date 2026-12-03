export interface Marco {
  /** Ano ou período (ex.: 1992 ou "1995–97") */
  ano: number | string;
  /** Título do marco (Quem Somos) */
  rotulo: string;
  /** Texto completo (Quem Somos) */
  texto: string;
  /** Texto curto para a home. Marcos sem resumo não aparecem na home. */
  resumo?: string;
  /** Marco principal: círculo grande e ano em ocre */
  principal?: boolean;
  /** Período em que a escola esteve fora do seu lugar: círculo vazado (Quem Somos) */
  vazio?: boolean;
  /**
   * Na Quem Somos, marcos seguidos com o mesmo grupo viram uma única linha compacta:
   * o grupo aparece no lugar do ano e os rótulos curtos lado a lado.
   * Na home cada marco continua aparecendo sozinho.
   */
  grupo?: string;
  /** Nome curto usado na linha compacta do grupo */
  rotuloCurto?: string;
}

export const linhaDoTempo: Marco[] = [
  {
    ano: 1992,
    rotulo: 'Nasce a OIBI',
    texto:
      'As comunidades Baniwa e Coripaco do Içana se organizam na OIBI e colocam a educação dos jovens na pauta do movimento.',
    resumo: 'Nasce a OIBI, Associação Indígena da Bacia do Içana.',
  },
  {
    ano: '1995–97',
    rotulo: 'Os encontros de educação',
    texto:
      'Três grandes encontros discutem que tipo de escola as comunidades querem, seus objetivos, métodos e funcionamento.',
    resumo: 'Três encontros definem o que seria a escola e como funcionaria.',
  },
  {
    ano: '1998–2000',
    rotulo: 'A grafia Baniwa',
    grupo: '1998–1999',
    rotuloCurto: 'Grafia Baniwa',
    texto: 'Oficinas definem a grafia da língua Baniwa, e começa a implantação da Escola Pamáali.',
    resumo: 'Oficinas definem a escrita da língua Baniwa.',
  },
  {
    ano: 1999,
    rotulo: 'Começa a construção',
    grupo: '1998–1999',
    rotuloCurto: 'Início da construção',
    texto:
      'Em setembro, durante o quarto encontro de educação, começam a limpeza do local e a construção das estruturas da escola.',
    resumo: '4º encontro, em setembro: limpeza do local e início das obras.',
  },
  {
    ano: 2000,
    rotulo: 'A aula inaugural',
    texto:
      'Em 28 de agosto, alunos, professores e o assessor Ricardo chegam à Pamáali. No dia 29, Bonifácio José, um dos idealizadores, dá a primeira aula.',
    resumo: 'Em 29 de agosto, a aula inaugural dá início às atividades.',
    principal: true,
  },
  {
    ano: 2004,
    rotulo: 'Projeto Político Pedagógico',
    grupo: '2004–2009',
    rotuloCurto: 'Projeto Pedagógico',
    texto: 'Em maio, o Projeto Político Pedagógico da escola é aprovado pelo Conselho Municipal de Educação.',
    resumo: 'Projeto Político Pedagógico aprovado pelo Conselho Municipal de Educação.',
  },
  {
    ano: 2007,
    rotulo: 'Centro de Pesquisa Kalidoa',
    grupo: '2004–2009',
    rotuloCurto: 'Kalidoa',
    texto: 'Nasce o Centro de Pesquisa Kalidoa.',
    resumo: 'Nasce o Centro de Pesquisa Kalidoa.',
  },
  {
    ano: 2009,
    rotulo: 'Ensino Médio',
    grupo: '2004–2009',
    rotuloCurto: 'Ensino Médio',
    texto: 'Começam as turmas de Ensino Médio na escola Pamáali.',
    resumo: 'Começam as turmas de Ensino Médio.',
  },
  {
    ano: 2012,
    rotulo: 'Longe de casa',
    texto:
      'A escola deixa o local de origem e passa a funcionar na comunidade de Tucumã, onde a metodologia original deixa de ser praticada.',
    vazio: true,
  },
  {
    ano: 2016,
    rotulo: 'Reconhecimento do MEC',
    texto:
      'A escola recebe do MEC o “Certificado de Inovação e Criatividade na Educação Básica”, como instituição de referência para a inovação e a criatividade na educação básica do Brasil.',
    resumo: 'Reconhecimento do MEC: Certificado de Inovação e Criatividade na Educação Básica.',
  },
  {
    ano: 2019,
    rotulo: 'O compromisso de voltar',
    texto:
      'Bonifácio José é eleito presidente da ACEP para reerguer a escola no lugar onde foi construída, com a mesma metodologia.',
  },
  {
    ano: 2023,
    rotulo: 'De volta às origens',
    texto:
      'Em outubro, a Pamáali volta a funcionar no local onde nasceu, com nova coordenação e novos professores.',
    resumo: 'Em outubro, a escola volta a funcionar no local onde nasceu.',
  },
  {
    ano: 2025,
    rotulo: '25 anos da Pamáali',
    texto: 'Um quarto de século de educação Baniwa e Coripaco, feita no território.',
    resumo: '25 anos da Pamáali.',
    principal: true,
  },
];
