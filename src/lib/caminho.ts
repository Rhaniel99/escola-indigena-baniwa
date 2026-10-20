/**
 * Monta links internos respeitando o `base` do astro.config.
 * No GitHub Pages o site fica em usuario.github.io/escola-baniwa/, então
 * caminho('/galeria') vira '/escola-baniwa/galeria'. Sem base, nada muda.
 */
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export function caminho(destino: string): string {
  if (/^(https?:|mailto:|tel:|#)/.test(destino)) return destino;
  return `${base}${destino.startsWith('/') ? destino : `/${destino}`}`;
}

/** Caminho da página atual sem o base, para comparar com os links do menu */
export function semBase(pathname: string): string {
  const semPrefixo = base && pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  return semPrefixo.replace(/\/$/, '') || '/';
}
