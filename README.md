# Escola Indígena Baniwa e Coripaco Pamáali

Site da Escola Pamáali, escola indígena criada pelas comunidades Baniwa e Coripaco no Médio Rio Içana, em São Gabriel da Cachoeira (AM).

Prévia: https://rhaniel99.github.io/escola-indigena-baniwa/

O site apresenta a história da escola, a proposta pedagógica, a rotina dos alunos, os projetos e uma galeria de fotos. É um site estático, sem banco de dados e sem servidor. Isso deixa as páginas leves, o que importa para quem acessa do interior com internet fraca.

## Tecnologias

- [Astro 7](https://astro.build) com TypeScript
- [Tailwind CSS 4](https://tailwindcss.com)
- Fontes Bitter e Nunito Sans, servidas pelo próprio site via Fontsource
- GitHub Actions para publicar no GitHub Pages

Quase não há JavaScript no navegador. Ele só aparece no menu do celular, no filtro e na ampliação de fotos da galeria e no formulário de contato.

## Rodando no seu computador

Precisa do Node 22.22 ou mais novo.

```bash
npm install
npm run dev
```

O site abre em http://localhost:4321.

Outros comandos:

```bash
npm run build     # gera o site final na pasta dist/
npm run preview   # abre o resultado do build para conferir
npx astro check   # verifica erros de TypeScript
```

## Organização das pastas

```
src/
├── pages/        rotas do site (cada arquivo é uma página)
├── features/     seções de cada página, separadas por área
│   ├── home/
│   ├── quem-somos/
│   ├── dia-a-dia/
│   ├── projetos/
│   ├── galeria/
│   └── contato/
├── components/   peças usadas em várias páginas
│   ├── layout/   cabeçalho e rodapé
│   └── ui/       títulos, faixas, imagens etc.
├── content/      textos dos projetos, em Markdown
├── data/         dados que mudam com frequência (contato, menu, linha do tempo, galeria)
├── assets/       fotos e logo (o Astro otimiza na hora do build)
├── layouts/      estrutura HTML comum a todas as páginas
├── lib/          funções auxiliares
└── styles/       cores, fontes e estilos globais
```

As páginas em `pages/` só juntam as seções. O conteúdo de verdade fica em `features/` e em `data/`.

## Como atualizar o conteúdo

### Publicar um projeto

Crie um arquivo `.md` em `src/content/projetos/`. O nome do arquivo vira o endereço da página (`/projetos/nome-do-arquivo`). Copie o cabeçalho de um dos projetos que já existem:

```markdown
---
titulo: Nome do projeto
resumo: Uma ou duas frases. Aparece nos cards e na prévia do WhatsApp.
data: 2026-04-01
categoria: Pesquisa          # Pesquisa, Manejo ambiental, Formação ou Comunidade
capa: ../../assets/fotos/nome-da-foto.jpg
capaAlt: Descrição da foto para quem usa leitor de tela
parceiros:                   # opcional
  - EIBC Pamáali
  - OIBI
rascunho: false              # true esconde o projeto do site
---

Texto do projeto em Markdown.
```

Se faltar algum campo ou a foto não for encontrada, o Astro mostra o erro no terminal.

### Adicionar fotos na galeria

1. Coloque a foto em `src/assets/fotos/`.
2. Em `src/data/galeria.ts`, importe a foto no topo e acrescente um item na lista, com a categoria e a legenda.

As categorias sem nenhuma foto não aparecem nos filtros.

### Contato, menu e linha do tempo

- E-mail, telefone e endereço: `src/data/site.ts`
- Itens do menu: `src/data/navegacao.ts`
- Linha do tempo (home e Quem Somos): `src/data/linha-do-tempo.ts`

### Formulário de contato

Sem configuração, o formulário abre o programa de e-mail da pessoa com a mensagem já preenchida. Para receber as mensagens direto pelo site, crie um formulário gratuito no [Formspree](https://formspree.io) e cole o endereço gerado em `formulario`, no arquivo `src/data/site.ts`.

## Publicação

Cada push na branch `main` publica o site no GitHub Pages pelo workflow `.github/workflows/deploy.yml`.

Na primeira vez, é preciso ativar em **Settings → Pages → Source → GitHub Actions**.

O endereço e o prefixo do repositório são definidos pelo próprio workflow, então o mesmo código funciona no GitHub Pages e no computador. A versão do GitHub Pages está marcada para não aparecer no Google (variável `PUBLIC_NAO_INDEXAR`). Quando o site ganhar um domínio próprio, é só remover essa linha.

## Antes de ir para o ar

Alguns conteúdos ainda precisam ser confirmados com a escola:

- [ ] Telefone de contato (o atual é provisório)
- [ ] Ano em que a escola passou a oferecer o ensino médio (a linha do tempo diz 2007)
- [ ] Datas e detalhes dos dois projetos publicados
- [ ] Fotos para os espaços que ainda estão vazios (O Dia a Dia, momentos históricos, parceiros)
- [ ] Domínio definitivo

## Conteúdo e imagens

Os textos foram escritos a partir de materiais da própria escola, como o folder dos 10 anos da Pamáali. As fotos e as informações sobre a escola e as comunidades pertencem à Escola Pamáali e às comunidades Baniwa e Coripaco. Não reutilize sem autorização.
