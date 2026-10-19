export interface ItemMenu {
  rotulo: string;
  href: string;
}

export const menu: ItemMenu[] = [
  { rotulo: 'Início', href: '/' },
  { rotulo: 'Quem Somos', href: '/quem-somos' },
  { rotulo: 'Proposta Pedagógica', href: '/proposta-pedagogica' },
  { rotulo: 'O Dia a Dia', href: '/dia-a-dia' },
  { rotulo: 'Projetos da Escola', href: '/projetos' },
  { rotulo: 'Galeria', href: '/galeria' },
  { rotulo: 'Contato', href: '/contato' },
];
