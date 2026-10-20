import { getCollection, type CollectionEntry } from 'astro:content';

export type Projeto = CollectionEntry<'projetos'>;

/** Projetos publicados, do mais recente para o mais antigo */
export async function listarProjetos(): Promise<Projeto[]> {
  const projetos = await getCollection('projetos', ({ data }) => !data.rascunho);
  return projetos.sort((a, b) => b.data.data.getTime() - a.data.data.getTime());
}

const formatoData = new Intl.DateTimeFormat('pt-BR', {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

/** "abril de 2026" */
export function formatarData(data: Date): string {
  return formatoData.format(data);
}
