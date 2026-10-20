import type { ImageMetadata } from 'astro';
import vistaAerea from '@/assets/fotos/escola-vista-aerea.jpg';
import vistaDeCima from '@/assets/fotos/escola-vista-de-cima.jpg';
import predios from '@/assets/fotos/predios-da-escola.jpg';
import turma from '@/assets/fotos/turma-manejo-recursos.jpg';
import cana from '@/assets/fotos/cana-de-acucar.jpg';
import pesquisa from '@/assets/fotos/pesquisa-lixo-medio-icana.jpg';

export const categorias = {
  alunos: 'Alunos e turmas',
  campo: 'Atividades de campo',
  vida: 'Vida na escola',
  territorio: 'Escola e território',
  historia: 'Momentos históricos',
} as const;

export type Categoria = keyof typeof categorias;

export interface FotoGaleria {
  foto: ImageMetadata;
  /** Descrição da foto para quem usa leitor de tela */
  alt: string;
  /** Legenda que aparece na foto ampliada */
  legenda: string;
  categoria: Categoria;
  /**
   * Tamanho no mosaico. 'grande' ocupa 2 colunas e 2 linhas; 'largo' ocupa a largura toda
   * (bom para paisagens e para fechar o mosaico). Sem valor, a foto fica no tamanho normal.
   */
  formato?: 'grande' | 'largo';
}

/**
 * Para adicionar uma foto: coloque o arquivo em src/assets/fotos/, importe no topo
 * e acrescente um item aqui. A ordem da lista é a ordem na página.
 * Categorias sem nenhuma foto não aparecem nos filtros.
 */
export const fotos: FotoGaleria[] = [
  {
    foto: turma,
    alt: 'Turma do curso de manejo dos recursos naturais reunida na sala de aula da escola',
    legenda: 'Turma do curso de uso e manejo dos recursos naturais.',
    categoria: 'alunos',
    formato: 'grande',
  },
  {
    foto: vistaAerea,
    alt: 'Vista aérea da Escola Pamáali: a clareira com as casas da escola cercada pela floresta',
    legenda: 'A clareira da escola, cercada pela floresta do Médio Içana.',
    categoria: 'territorio',
  },
  {
    foto: cana,
    alt: 'Alunos carregam uma bacia cheia de pedaços de cana-de-açúcar no pátio da escola',
    legenda: 'Cana-de-açúcar repartida no pátio da escola.',
    categoria: 'vida',
  },
  {
    foto: pesquisa,
    alt: 'Alunos seguram cartazes da pesquisa sobre o lixo no Médio Içana, escritos em português e em Baniwa',
    legenda: 'Apresentação da pesquisa sobre o lixo no Médio Içana, em português e em Baniwa.',
    categoria: 'alunos',
  },
  {
    foto: predios,
    alt: 'Casas da escola, pintadas de azul e verde, no pátio de areia branca diante da floresta',
    legenda: 'As casas da escola, no pátio de areia branca.',
    categoria: 'vida',
  },
  {
    foto: vistaDeCima,
    alt: 'Vista de cima da Escola Pamáali: as casas em fila na clareira, a floresta em volta e o rio Içana no canto',
    legenda: 'A escola vista de cima, entre a floresta e o rio Içana.',
    categoria: 'territorio',
    formato: 'largo',
  },
];
