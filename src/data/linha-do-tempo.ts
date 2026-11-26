export interface Marco {
  /** Ano ou período (ex.: 1992 ou "1995-97") */
  ano: number | string;
  /** Palavra-chave do período (aparece na Quem Somos) */
  rotulo: string;
  /** Texto completo (Quem Somos) */
  texto: string;
  /** Texto curto para a home. Marcos sem resumo não aparecem na home. */
  resumo?: string;
  /** Marco mais recente ganha a borda marrom em vez da ocre */
  destaque?: boolean;
}

export const linhaDoTempo: Marco[] = [
  {
    ano: 1992,
    rotulo: 'Nasce a OIBI',
    texto: 'As comunidades Baniwa do Içana se organizam na OIBI, a Organização Indígena da Bacia do Içana.',
    resumo: 'Nasce a OIBI - Associação Indígena da Bacia do Içana.',
    destaque: true,
  },
  {
    ano: '1995-97',
    rotulo: 'Mobilização',
    texto: 'Grandes encontros organizados pela OIBI discutem, com o povo Baniwa e Coripaco, sobre que tipo de escola as comunidades querem, seus objetivos, métodos e funcionamento.',
    resumo: 'Três encontros definem o que seria a escola e como funcionaria.',
    destaque: true,
  },
  {
    ano: 1998,
    rotulo: 'A grafia Baniwa',
    texto: 'Definição da grafia Baniwa, através de oficinas e Implantação da Escola Pamáali.',
    resumo: 'Oficinas definem a escrita da língua Baniwa.',
    destaque: true,
  },
  {
    ano: 1999,
    rotulo: 'Começa a construção',
    texto: 'Em setembro de 1999 durante o quarto encontro de educação, se deu início a limpeza do local e inicia construção das estruturas da escola Pamáali.',
    resumo: '4º encontro: limpeza do local e obras.',
    destaque: true,
  },
  {
    ano: 2000,
    rotulo: 'Início das aulas',
    texto: 'Em 29 de agosto, começam as atividades.',
    resumo: 'Em 29 de agosto, começam as atividades.',
    destaque: true,
  },
  {
    ano: 2004,
    rotulo: 'Projeto Político Pedagógico',
    texto: 'Aprovado em maio pelo Conselho Municipal de Educação.',
    resumo: 'Aprovado em maio pelo Conselho Municipal de Educação.',
    destaque: true,
  },
  {
    ano: 2016,
    rotulo: 'Reconhecimento do MEC',
    texto: 'Em 2016 a escola Recebeu certificado de reconhecimento pelo MEC -“Certificado de Inovação e Criatividade na educação Básica”, como a instituição de referência para inovação e a criatividade na educação básica do Brasil.',
    resumo: 'Reconhecimento do MEC - Certificado de Inovação e Criatividade na educação Básica.',
    destaque: true,
  },
];
