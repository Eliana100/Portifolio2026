# Portfólio — Eliana Silva

Site feito com [Astro](https://astro.build). Gera HTML estático, rápido e fácil de o Google ler.
Idiomas: português (`/`) e inglês (`/en/`).

## Rodar no computador

```bash
npm install      # só na primeira vez
npm run dev      # abre em http://localhost:4321 e atualiza sozinho ao salvar
npm run build    # gera a versão final na pasta dist/
```

## Onde mexer

| Quero mudar… | Arquivo |
|---|---|
| E-mail, WhatsApp, LinkedIn, GitHub, Discord, depoimento | `src/config.ts` |
| Textos fixos do site (hero, serviços, sobre, trajetória, contato) | `src/i18n/ui.ts` |
| Um projeto | `src/content/projetos/pt/<projeto>.md` e `src/content/projetos/en/<projeto>.md` |
| Cores, fontes e espaçamentos | `src/styles/global.css` (topo do arquivo) |
| Imagens dos projetos | `src/assets/projetos/<projeto>/` |
| Currículo em PDF | `public/curriculo-eliana-silva.pdf` (e `public/resume-eliana-silva.pdf` em inglês) |

O botão de currículo só aparece quando o PDF existir em `public/`.

## Adicionar um projeto novo

1. Copie um arquivo existente em `src/content/projetos/pt/` com outro nome, por exemplo `meu-projeto.md`.
   O nome do arquivo vira o endereço: `/projetos/meu-projeto/`.
2. Edite o cabeçalho entre os `---` (título, resumo, tipo, papel, stack, links…) e o texto abaixo.
3. Coloque as imagens em `src/assets/projetos/meu-projeto/` (WebP ou JPG, até ~1600 px de largura).
4. Faça a versão em inglês com **o mesmo nome de arquivo** em `src/content/projetos/en/`.
5. `ordem` define a posição na página. `destaque: true` deixa o cartão grande no topo.
   `rascunho: true` esconde o projeto sem apagar.

A galeria (`galeria:`) é a primeira coisa que aparece no case. Prints de página inteira podem entrar
sem cortar: o visualizador rola a tela por dentro. Sem galeria, a capa vira a única imagem.

Títulos `##` sem texto embaixo não aparecem no site. Dá para deixar o esqueleto pronto e preencher depois.
Comentários `<!-- COMPLETAR: ... -->` também não aparecem.

## Imagens

`npm run imagens` converte os originais da pasta `../../Portifolio/img` em WebP leves e gera
`public/og.png` (imagem que aparece ao compartilhar o link). Para incluir uma imagem nova, adicione
uma linha na lista do arquivo `scripts/preparar-imagens.mjs`.

## Publicar na Vercel

1. Crie um repositório novo no GitHub e envie esta pasta `site/` como raiz do repositório.
2. Na Vercel: **Add New → Project**, escolha o repositório. Ela detecta o Astro sozinha.
3. Depois do primeiro deploy, em **Analytics**, ative o **Web Analytics** (gratuito).
4. Troque `site:` em `astro.config.mjs` e a linha `Sitemap:` em `public/robots.txt` pelo endereço final.
5. Cadastre o site no [Google Search Console](https://search.google.com/search-console) e envie
   `https://SEU-ENDERECO/sitemap-index.xml`.

## Acessibilidade

- Contraste de texto AA nos dois temas.
- Navegação por teclado, link "Pular para o conteúdo" e foco visível.
- Animações desligadas para quem ativa "reduzir movimento" no sistema.

Para IAs e para quem for mexer no código: leia `AGENTS.md`.
