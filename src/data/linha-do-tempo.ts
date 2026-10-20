export interface Marco {
  ano: number;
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
    rotulo: 'Organização',
    texto: 'As comunidades Baniwa do Içana se organizam na OIBI, a Organização Indígena da Bacia do Içana.',
    resumo: 'As comunidades do Içana se organizam na OIBI e passam a exigir uma escola própria.',
  },
  {
    ano: 1996,
    rotulo: 'Mobilização',
    texto: 'Grandes encontros organizados pela OIBI discutem, com toda a população Baniwa e Coripaco, que escola as comunidades querem: seus objetivos, método e funcionamento.',
  },
  {
    ano: 2000,
    rotulo: 'Implantação',
    texto: 'Em setembro, nasce dessas assembleias uma comunidade-escola às margens do Médio Içana, na Terra Indígena Alto Rio Negro.',
    resumo: 'A Escola Pamáali é implantada às margens do Médio Içana.',
  },
  {
    ano: 2001,
    rotulo: 'Fundamental',
    texto: 'Começam as turmas dos anos finais do ensino fundamental. Em dezembro, é fundada a ACEP, a associação do conselho da escola.',
    resumo: 'Começam as turmas dos anos finais do ensino fundamental.',
  },
  {
    ano: 2007,
    rotulo: 'Ensino médio',
    texto: 'O ensino médio é reconhecido, e os jovens seguem estudando sem precisar deixar o território.',
    resumo: 'A escola conquista o ensino médio, sem que os jovens precisem deixar o território.',
    destaque: true,
  },
];
