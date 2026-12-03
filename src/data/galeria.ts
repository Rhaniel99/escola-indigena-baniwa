import type { ImageMetadata } from 'astro';
import vistaAerea from '@/assets/fotos/escola-vista-aerea.jpg';
import vistaDeCima from '@/assets/fotos/escola-vista-de-cima.jpg';
import predios from '@/assets/fotos/predios-da-escola.jpg';
import turma from '@/assets/fotos/turma-manejo-recursos.jpg';
import cana from '@/assets/fotos/cana-de-acucar.jpg';
import pesquisa from '@/assets/fotos/pesquisa-lixo-medio-icana.jpg';
import ceramicaCestaria from '@/assets/fotos/curso-de-ceramica-cestaria.jpg';
import encontroJovens from '@/assets/fotos/segundo-encontro-de-jovens.jpg';
import palestraEncontro from '@/assets/fotos/palestra-segundo-encontro-de-jovens.jpg';
import paisagemComunidade from '@/assets/fotos/paisagem-comunidade.jpg';
import palestraJuvencio from '@/assets/fotos/palestra-juvencio-dzoodzo.jpg';
import mapeamento from '@/assets/fotos/pesquisa-mapeamento-medio-içana.jpg';
import palestraSociolinguistico from '@/assets/fotos/palestra-sociolinguistico.jpg';
import camera from '@/assets/fotos/camera1.jpg';
import liderancasTurma from '@/assets/fotos/projeto-gestao-territorial1.jpg';
import liderancasPalestra from '@/assets/fotos/projeto-gestao-territorial2.jpg';
import liderancasCamera from '@/assets/fotos/projeto-gestao-territorial3-camera.jpg';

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
    foto: ceramicaCestaria,
    alt: 'Alunos e professores de camiseta verde reunidos em frente a uma casa de madeira da escola, no pátio de areia',
    legenda: 'Turma do curso de cerâmica e cestaria 2023.',
    categoria: 'alunos',
  },
  {
    foto: palestraJuvencio,
    alt: 'Juvêncio Dzoodzo, de boné e camiseta azul, fala de pé para alunos sentados em carteiras numa sala de madeira aberta para a floresta',
    legenda: 'Palestra do mestre e cientista ambiental Juvêncio Dzoodzo com os alunos.',
    categoria: 'alunos',
  },
  {
    foto: mapeamento,
    alt: 'Cinco alunos seguram na floresta um grande mapa desenhado à mão do Médio Içana, com o título Mapa de Lugares',
    legenda: 'Pesquisa de mapeamento dos lugares do Médio Içana.',
    categoria: 'campo',
    formato: 'grande',
  },
  {
    foto: predios,
    alt: 'Casas da escola, pintadas de azul e verde, no pátio de areia branca diante da floresta',
    legenda: 'As casas da escola, no pátio de areia branca.',
    categoria: 'vida',
  },
  {
    foto: palestraEncontro,
    alt: 'Salão cheio de jovens sentados ouvindo um palestrante de camisa branca, com enfeites de palha trançada no teto',
    legenda: 'Palestra no II Encontro de Jovens Baniwa e Koripako, em 2023.',
    categoria: 'historia',
  },
  {
    foto: encontroJovens,
    alt: 'Faixa do II Encontro de Jovens Baniwa e Koripako, de 26 a 28 de junho de 2023, enfeitada com palha trançada',
    legenda: 'II Encontro de Jovens Baniwa e Koripako: formação política, direitos indígenas, emergência climática e associativismo.',
    categoria: 'historia',
  },
  {
    foto: palestraSociolinguistico,
    alt: 'Moradores sentados em bancos brancos num salão comunitário coberto ouvem duas mulheres que falam à frente, perto de um púlpito',
    legenda:
      'Encontro do projeto de documentação e diagnóstico sociolinguístico da língua e cultura Medzeniakonai (Baniwa e Koripako), em março de 2026.',
    categoria: 'campo',
  },
  {
    foto: camera,
    alt: 'Câmera de vídeo gravando um encontro: na tela aparece o salão com pessoas sentadas em cadeiras azuis',
    legenda:
      'Gravação para o diagnóstico sociolinguístico Medzeniakonai, em parceria com a FOIRN e a Nadzoeri. Foto: E. Baniwa.',
    categoria: 'campo',
  },
  {
    foto: liderancasTurma,
    alt: 'Lideranças, a maioria de camiseta verde, sentadas em carteiras azuis numa sala de madeira, com notebooks e um projetor sobre a mesa à frente',
    legenda: 'Curso de formação de lideranças Baniwa do Médio Içana II, na Pamáali, em maio de 2026.',
    categoria: 'historia',
    formato: 'grande',
  },
  {
    foto: liderancasPalestra,
    alt: 'Um palestrante de camiseta vinho fala ao microfone diante dos participantes, numa sala de madeira com projeção na parede',
    legenda: 'Fala no curso de formação de lideranças, sobre direitos indígenas e gestão territorial.',
    categoria: 'historia',
  },
  {
    foto: liderancasCamera,
    alt: 'Câmera de vídeo grava uma das falas do curso: na tela aparece o palestrante ao microfone ao lado da projeção',
    legenda: 'Gravação do curso de formação de lideranças. Foto: E. Baniwa.',
    categoria: 'historia',
  },
  {
    foto: vistaDeCima,
    alt: 'Vista de cima da Escola Pamáali: as casas em fila na clareira, a floresta em volta e o rio Içana no canto',
    legenda: 'A escola vista de cima, entre a floresta e o rio Içana.',
    categoria: 'territorio',
    formato: 'largo',
  },
];
