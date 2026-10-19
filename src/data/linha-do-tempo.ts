export interface Marco {
  ano: number;
  texto: string;
  /** Marco atual/mais recente ganha a borda marrom em vez da ocre */
  destaque?: boolean;
}

export const linhaDoTempo: Marco[] = [
  {
    ano: 1992,
    texto: 'As comunidades do Içana se organizam na OIBI e passam a exigir uma escola própria.',
  },
  {
    ano: 2000,
    texto: 'A Escola Pamáali é implantada às margens do Médio Içana.',
  },
  {
    ano: 2001,
    texto: 'Começam as turmas de ensino fundamental — anos finais.',
  },
  {
    ano: 2007,
    texto: 'A escola conquista o ensino médio, sem que os jovens precisem deixar o território.',
    destaque: true,
  },
];
