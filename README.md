# GodFix Assistência Técnica: landing page

Site de uma página (Next.js + TypeScript + Tailwind), exportado como site estático. Sem banco de dados e sem backend.

## Rodar no seu computador

Precisa do [Node.js](https://nodejs.org) 18 ou mais novo.

```bash
npm install
npm run dev        # abre em http://localhost:3000
npm run build      # gera a pasta "out" (site estático final)
```

## Como editar os dados

Abra `src/data/site.ts`. Tudo está lá: WhatsApp, endereço, link do mapa, horários, serviços e preços, garantia e redes sociais.

- Campos com `TODO` ainda precisam ser preenchidos. Enquanto estiverem assim, o site esconde a informação ou usa um texto neutro.
- **WhatsApp**: só números, com `55` + DDD + número (exemplo: `5599912345678`).
- **Preço**: número em reais. Use `null` para mostrar "Valor sob orçamento".
- **Garantia**: mude `garantiaDias`. O número aparece na página toda.
- **Site publicado**: depois do deploy, preencha `url` para completar o SEO.

## Como trocar o logo

Substitua o arquivo `public/logo.png` pelo seu logo (mesmo nome). O logo tem texto preto, então ele fica sempre sobre fundo branco. Proporção recomendada: 2,5 de largura para 1 de altura, por exemplo 800x320 px.

## Deploy gratuito

Primeiro, rode `npm run build`. A pasta `out` é o site pronto.

**Cloudflare Pages (recomendado)**
1. Suba o projeto para um repositório no GitHub.
2. Em dash.cloudflare.com, vá em Workers e Pages, Criar, Pages, Conectar ao Git.
3. Escolha o repositório. Comando de build: `npm run build`. Diretório de saída: `out`.
4. Clique em Salvar e implantar. Você recebe um endereço `.pages.dev`.

**Netlify**: Add new site, Import from Git. Build command `npm run build`, publish directory `out`. Ou arraste a pasta `out` em app.netlify.com/drop.

**Vercel**: Add New Project, importe o repositório. O Next.js é detectado sozinho e o export estático funciona sem ajustes.

**GitHub Pages**
1. No `next.config.mjs`, descomente `basePath` e coloque o nome do repositório.
2. Rode `npm run build` e publique o conteúdo da pasta `out` na branch `gh-pages` (ou use uma GitHub Action de Pages).
3. Em Settings, Pages, escolha a branch publicada.

Depois de publicar, copie o endereço final para o campo `url` em `src/data/site.ts` e faça o deploy de novo.
