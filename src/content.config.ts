import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Projetos da Escola: cada arquivo .md em src/content/projetos vira uma página
 * em /projetos/nome-do-arquivo. O bloco entre os --- no topo do arquivo precisa
 * seguir este formato; se faltar algo, o Astro avisa no terminal.
 */
const projetos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projetos' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      /** Uma ou duas frases. Aparece nos cards e na prévia do WhatsApp. */
      resumo: z.string(),
      data: z.coerce.date(),
      categoria: z.enum(['Pesquisa', 'Manejo ambiental', 'Formação', 'Comunidade']),
      capa: image(),
      capaAlt: z.string(),
      /** Quem realizou ou apoiou, se quiser listar */
      parceiros: z.array(z.string()).optional(),
      /** true esconde o projeto do site (bom para textos ainda em revisão) */
      rascunho: z.boolean().default(false),
    }),
});

export const collections = { projetos };
