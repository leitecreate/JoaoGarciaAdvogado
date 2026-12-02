# João Garcia, advogado: site institucional

Instruções técnicas deste código. Negócio, pendências e decisões: `../LEIA-ME.md`. Visual: `DESIGN.md` (manda no visual).
Padrão de trabalho: `00 - Clientes/CLAUDE.md`.

## Como trabalhar aqui
- Dados do negócio só em `lib/site.ts`. Textos em `lib/content.ts`, avaliações em `lib/reviews.ts`, fotos em `lib/images.ts`.
- Fotos: originais PNG em `../material-cliente/recebido/imagens/`; as do site ficam em `public/images/` (o script
  `gerar-fotos.py` citado antes não está nesta pasta nem na do cliente: ficou no outro PC). Nunca recomprima nem reduza:
  quem comprime é o `next/image` (q90). `joao-garcia-mesa.png` é um recorte (sem reduzir) de `joao-garcia-atendimento.png`
  sem a pessoa de costas, que podia ser gerada (01/12/2026).
- Marca: logo original em `../material-cliente/identidade/logo-original/`. O brasão v4 não é mais usado. Os arquivos em uso estão em `public/brand/`.
- A LP de auxílio-acidente é outro projeto (`../lp-auxilio-acidente/`): não misturar os códigos.
- Tokens de tamanho: `lib/utils.ts` ensina o `tailwind-merge` sobre eles; token novo entra lá também.
- Antes de entregar: `npm run lint`, `npm run build`, olhar em 375/768/1440 px e conferir a lista de qualidade de `00 - Clientes/CLAUDE.md`.
- Publicação: push na `main` publica na Vercel. Trabalho em andamento vai num ramo (gera só prévia).

## Cloudflare (preparado em 01/12/2026; publicação quando o João aprovar)
- Adaptador OpenNext: `wrangler.jsonc` (Worker, imagens pelo binding `IMAGES`) e `open-next.config.ts` (cache de leitura
  nos arquivos estáticos: o site é SSG). Funciona também na Vercel: as métricas da Vercel só carregam quando `VERCEL` existe.
- Publicar pelo GitHub (Workers Builds, no painel: Workers & Pages > Create > Import a repository), nunca `wrangler deploy`
  do computador. Build command: `npx opennextjs-cloudflare build`. Deploy command: `npx opennextjs-cloudflare deploy`.
- Variáveis: `NEXT_PUBLIC_SITE_URL` em Build > Variables (o Next grava no build) e em Variables and Secrets; segredos em
  Variables and Secrets (lista em `.env.example`). Domínio próprio: Settings > Domains & Routes.
- Avisos do adaptador (01/12/2026): "Cache Components not fully supported": nenhum código usa `'use cache'`/`cacheLife`, e
  no runtime da Cloudflare (`npm run preview`) as páginas e as imagens funcionaram. Se algo estranhar depois de publicar,
  desligue `cacheComponents` e `partialPrefetching` no `next.config.ts`. "Windows não é totalmente compatível": o build
  oficial roda na Cloudflare (Linux); o preview no Windows funcionou.
- Ao migrar: cadastre `NEXT_PUBLIC_SITE_URL` com o domínio novo (sem ela, canonical, sitemap e compartilhamento continuam
  apontando para joaogarciaadv.vercel.app) e só depois desligue o projeto na Vercel.

## Comandos
- `npm run dev`: http://localhost:3000
- `npm run build`
- `npm run start -- --port 3123`: serve o build de produção (use para o `inspect.mjs` da taste-skill)
- `npm run lint`
- `npm run preview`: build da Cloudflare e o site rodando no runtime dela (workerd), no computador
