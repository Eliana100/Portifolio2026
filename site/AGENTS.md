# AGENTS.md — guia do projeto para IAs e pessoas desenvolvedoras

Portfólio de **Eliana Silva ("Lili")**: desenvolvedora front-end com olhar de design e estudante de
Engenharia de Software. Este arquivo explica onde cada informação fica, como o site é montado e
as regras que já foram decididas com a dona do projeto. **Leia antes de mudar qualquer coisa.**

> `CLAUDE.md` só importa este arquivo. Atualize **este** quando algo mudar.

---

## 1. Para que serve o site

| Público | O que precisa encontrar |
|---|---|
| Recrutadores (estágio e dev júnior) | Quem ela é, formação, experiência, projetos com o papel dela, currículo, contato |
| Clientes freelance (Brasil e exterior) | Serviços, exemplos reais, como funciona, pedido de orçamento pelo WhatsApp |

Ela é **estudante em formação** e o site deixa isso claro: nada de títulos inflados ("sênior",
"especialista"). O objetivo de carreira é full stack. Hoje o ponto forte é front-end e design.

---

## 2. Comandos e ambiente

```bash
npm install          # primeira vez
npm run dev          # http://localhost:4321 (atualiza ao salvar)
npm run build        # gera dist/ (sempre rode antes de dar como pronto)
npm run imagens      # converte imagens originais em WebP (ver seção 6)
```

- **Astro 5** (site estático), TypeScript estrito, sem framework de UI. Node 20 funciona; o
  `create-astro` atual pede Node 22.
- **OneDrive:** o projeto está numa pasta do OneDrive. Por isso `astro.config.mjs` liga
  `usePolling` no Vite: sem isso o servidor de desenvolvimento não percebe arquivos salvos.
  Se a página continuar velha, pare o servidor, apague `.astro/` e `node_modules/.vite/` e
  rode `npm run dev` de novo. O OneDrive também pode travar `dist/` (erro `EPERM`) se um
  `astro preview` ficar aberto.
- **Modo escuro forçado do celular:** a meta `color-scheme` (Base.astro, trocada pelo botão de
  tema), `color-scheme: only dark/only light` e a regra `prefers-color-scheme` no global.css
  fazem o Chrome e o app Google respeitarem as cores do site. Não remova. O **Samsung Internet**
  escurece qualquer site mesmo assim; só resolve no aparelho (Labs → "Usar tema escuro do site").
  Para testar sem celular: Edge headless com `--force-dark-mode --enable-features=WebContentsForceDark`.
  No celular: `npx astro preview --host 0.0.0.0` e abrir `http://<IP do PC>:4321` no mesmo Wi-Fi.
- **Front matter YAML:** textos com `:` (dois-pontos) precisam de aspas, senão o build quebra.
  Ex.: `alt: "Resultado: valor da viagem"`.

---

## 3. Mapa dos arquivos

```
site/
├── AGENTS.md / CLAUDE.md      este guia
├── README.md                  guia curto para a dona do site (rodar, editar, publicar)
├── astro.config.mjs           domínio (site:), idiomas, sitemap, polling do OneDrive
├── scripts/preparar-imagens.mjs   originais → WebP, avatar rosa P&B, public/og.png
├── public/                    arquivos servidos como estão (favicon, og.png, robots.txt, PDFs do currículo)
└── src/
    ├── config.ts              DADOS PESSOAIS: nome, WhatsApp, e-mail, LinkedIn, GitHub, Discord,
    │                          nomes dos PDFs do currículo, mensagens prontas do WhatsApp, depoimento
    ├── content.config.ts      esquema (campos) de um projeto
    ├── content/projetos/
    │   ├── pt/<slug>.md       um projeto em português
    │   └── en/<slug>.md       o MESMO projeto em inglês (mesmo nome de arquivo = mesmo projeto)
    ├── assets/
    │   ├── pessoal/           foto.webp (topo) e avatar.webp (seção Sobre)
    │   └── projetos/<slug>/   imagens de cada projeto (WebP)
    ├── i18n/
    │   ├── ui.ts              TODOS os textos fixos do site, pt e en (hero, fatos, serviços,
    │   │                      processo, sobre, trajetória, contato, textos do case)
    │   ├── sofi.ts            falas e perguntas/respostas da assistente Sofi
    │   └── utils.ts           projetosPorIdioma, urlProjeto, urlOutroIdioma, urlCurriculo,
    │                          destacar() (transforma *palavra* em <strong>)
    ├── layouts/Base.astro     <head> (SEO, Open Graph, hreflang, JSON-LD), tema, analytics,
    │                          cabeçalho, rodapé e Sofi em todas as páginas
    ├── pages/
    │   ├── index.astro, en/index.astro           página inicial (usa Inicio.astro)
    │   ├── projetos/[slug].astro                 case em pt  → /projetos/<slug>/
    │   ├── en/projects/[slug].astro              case em en  → /en/projects/<slug>/
    │   └── 404.astro
    ├── components/
    │   ├── Inicio.astro       página inicial inteira: hero, faixa de fatos, projetos,
    │   │                      serviços + "Como funciona", sobre (avatar + trajetória), depoimento
    │   ├── CartaoProjeto.astro   cartão de projeto (estilo GitHub/IDE); cartão todo clicável
    │   ├── CapaCodigo.astro   capa "editor de código" para projetos sem imagem (ex.: K-Pop em Java)
    │   ├── PaginaCaso.astro   página de case: topo, GALERIA, ficha lateral, texto, próximo projeto, contato
    │   ├── Galeria.astro      visualizador: janela com rolagem interna p/ prints de página inteira,
    │   │                      "Rolar página", setas, miniaturas, teclado, swipe e modal tela cheia
    │   ├── Contato.astro      painel de chamada final (2 botões de WhatsApp + e-mail/LinkedIn/GitHub);
    │   │                      prop `compacto` para o fim dos cases
    │   ├── Botao.astro        botões oficiais: variante "rosa" (faíscas ✦ no hover) e "espelhado"
    │   │                      (cantos + brilho; Uiverse.io por tirth_5172, MIT)
    │   ├── Cabecalho.astro    topo fixo, menu, troca de idioma e tema, menu mobile
    │   ├── Rodape.astro       marca grande, "Siga", colunas Navegação/Projetos/Contato
    │   ├── Sofi.astro         assistente flutuante arrastável (ver seção 7)
    │   ├── SofiMascote.astro  mascote provisório da Sofi (SVG)
    │   └── Icone.astro        ícones SVG inline (adicione novos aqui)
    ├── lib/remover-secoes-vazias.mjs   esconde títulos ## sem texto nos cases
    └── styles/global.css      tokens (cores, fontes, larguras), tipografia, botões, utilitários
```

### "Quero mudar X" → arquivo

| Mudança | Onde |
|---|---|
| Telefone, e-mail, redes, mensagens do WhatsApp | `src/config.ts` |
| Texto do topo, serviços, sobre, trajetória, contato | `src/i18n/ui.ts` (pt **e** en) |
| O que a Sofi responde | `src/i18n/sofi.ts` (pt **e** en) |
| Um projeto | `src/content/projetos/pt/<slug>.md` + `en/<slug>.md` |
| Ordem dos projetos / destaque | campos `ordem` e `destaque` no .md |
| Cores, fonte, largura máxima, espaçamento das seções | topo de `src/styles/global.css` |
| Foto do topo / avatar | `src/assets/pessoal/` (gerados por `npm run imagens`) |
| Currículo | `public/curriculo-eliana-silva.pdf` e `public/resume-eliana-silva.pdf` (o botão só aparece se o PDF existir) |
| Domínio final | `site:` em `astro.config.mjs` e `Sitemap:` em `public/robots.txt` |

---

## 4. Projetos (conteúdo)

Cada projeto = dois arquivos com o mesmo nome (`pt/` e `en/`). O nome do arquivo é o slug da URL.
Campos (ver `src/content.config.ts`):

| Campo | Uso |
|---|---|
| `titulo`, `resumo`, `tipo`, `ano`, `papel`, `equipe` | textos do cartão e da ficha |
| `area` | `dev`, `design` ou `dev-design` |
| `stack` | lista de ferramentas (o cartão mostra as 4 primeiras) |
| `capa`, `capaAlt` | imagem do cartão na home. No case, só aparece se não houver `galeria` |
| `arquivos` | lista de arquivos para a capa "editor de código" (quando não há imagem) |
| `galeria` | lista `{ src, alt, legenda? }`. **É a primeira coisa do case.** Imagens altas (altura maior que 0,8 × a largura, como prints de página inteira) ganham rolagem interna e o botão "Rolar página" automaticamente. Item com `video: /videos/x.mp4` vira player, e o `src` dele é a capa do vídeo |
| `links` | `codigo`, `site`, `figma`, `docs` (URLs) e `privado: true` |
| `destaque` | cartão grande no topo da lista |
| `ordem` | posição (1 = primeiro) |
| `rascunho` | `true` esconde sem apagar |

Corpo do .md: seções `## Contexto`, `## O problema`, `## O que eu fiz`, `## Resultado`,
`## O que aprendi` (ou equivalentes). Títulos sem texto somem sozinhos.
Comentários `<!-- COMPLETAR -->` / `<!-- CONFIRMAR -->` marcam o que ela ainda precisa preencher.

### Adicionar um projeto (ex.: um site WordPress com telas do Figma)

1. Exporte as telas do Figma em PNG (página inteira pode, a galeria rola).
2. Ou coloque os originais na pasta de origem e adicione linhas em `IMAGENS` de
   `scripts/preparar-imagens.mjs` e rode `npm run imagens`, ou converta para WebP (≤ 1600 px de
   largura) e salve direto em `src/assets/projetos/<slug>/`.
3. Copie um .md parecido (ex.: `nova-fit.md`) para `pt/<slug>.md` e `en/<slug>.md`.
4. Preencha os campos. Cliente real = deixe isso explícito em `tipo` (ex.: "Cliente real · freelance").
   Se o site estiver no ar, `links.site`. Se o Figma puder ser público, `links.figma`.
5. Se o projeto serve de exemplo para um serviço, aponte `servicos.itens[].caso` em `ui.ts` para o slug.
6. `npm run build` e confira a página `/projetos/<slug>/`.

**Originais:** imagens e vídeos em tamanho original ficam **fora do repositório**, em
`../../Portifolio/img/` (os novos em `../../Portifolio/img/originais-novos/<slug>/`). No site entram
só as versões em WebP (largura máx. 1440–1600 px, qualidade ~80).

**Vídeo:** comprima antes (ex.: `ffmpeg -i entrada.mp4 -c:v libx264 -preset slow -crf 28
-pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 96k public/videos/<slug>.mp4`; o vídeo do Nova
Fit caiu de 43 MB para 3,7 MB), tire um quadro para a capa (`-ss 3 -frames:v 1`), salve a capa em
WebP em `src/assets/projetos/<slug>/` e adicione na galeria:
`{ src: <capa>, video: /videos/<slug>.mp4, alt: "..." }`. O player usa `preload="none"`.

---

## 5. Regras de design (decididas com a dona — não reverter sem pedir)

- **Referências:** FIAP Pós Tech (fluidez, respiro, títulos) e ganeko.dev. Personalidade nos
  detalhes: estrelas ✦, rosa, avatar, referências discretas a IDE (`/* comentário */`, fonte mono).
- **Cor:** rosa `#FF4D8D` é dela e é o mesmo nos dois temas. Texto rosa pequeno no tema claro usa
  `--rosa-texto` (#C2185B) para contraste. Tema escuro é o padrão; claro é opcional (botão).
- **Fonte:** Montserrat (alternativa gratuita à Gotham da FIAP) + IBM Plex Mono para detalhes.
- **Títulos de seção:** grandes, peso leve, CAIXA ALTA, uma palavra em negrito marcada com
  `*palavra*` em `ui.ts` e renderizada por `destacar()`. Rótulo acima: `01 — Projetos`.
- **Botões:** use sempre `<Botao>` (`variante="rosa"` para a ação principal, `"espelhado"` para a
  secundária). Não crie outros estilos de botão.
- **Espaço:** seções com bastante respiro, linhas finas de grade (`--linha-grade`), texto longo
  com `line-height` ~1.8 e largura de ~55 caracteres.
- **Proibido (ela achou com "cara de IA" ou pediu para tirar):** bolinha verde / "disponível
  para…", `$ whoami`, ✦ antes de cada título, etiquetas em pílula para tecnologias (use texto
  "HTML · CSS · JS"), caixas com borda em tudo, três bolinhas de janela na galeria.
- **Foto e avatar:** sempre P&B sobre fundo rosa, no mesmo estilo. A foto do topo acompanha a
  altura do texto ao lado; o avatar tem a largura da coluna da trajetória; no celular, centralizados.
- **Acessibilidade:** contraste AA nos dois temas, foco visível, navegação por teclado, textos
  alternativos reais (descreva o que a imagem mostra de fato), animações respeitam
  `prefers-reduced-motion`, nada de conteúdo que troca sozinho sem controle.

## 6. Regras de texto

- Tom **profissional e direto**, em primeira pessoa nas seções dela; a Sofi fala da "Lili" em
  terceira pessoa.
- **Não invente fatos** (números, clientes, resultados, datas). Se faltar, deixe `<!-- COMPLETAR -->`.
- Toda mudança de texto vale para **pt e en**. Espanhol está planejado para depois.
- Não mostrar os hackathons (decisão dela).

## 7. Sofi (assistente)

- **Botões de perguntas frequentes:** respostas prontas de `src/i18n/sofi.ts` (cada pergunta tem
  `pergunta`, `palavras` sem acento, `resposta` e `acoes`: `whatsapp-vaga`, `whatsapp-orcamento`,
  `curriculo`, `#ancora` ou URL). Instantâneas e sem custo.
- **Texto digitado:** vai para `src/pages/api/sofi.ts` (função na Vercel, decidido em 2026-12-11),
  que chama o **Google Gemini** (plano gratuito). A chave fica em `GEMINI_API_KEY` nas variáveis de
  ambiente da Vercel (nunca no código); `GEMINI_MODELO` troca o modelo se o Google aposentar o atual.
  O conhecimento dela é montado na hora a partir de `ui.ts`, `sofi.ts`, `config.ts` e dos projetos:
  atualize o site e ela já sabe. Tom: geração Z educada, estilo Duolingo, meme com moderação e
  sem meme em pergunta séria de recrutador. Não pode inventar fatos.
- Proteções: só aceita pedidos do próprio site, 500 caracteres por mensagem, 20 mensagens por IP a
  cada 10 min, últimas 8 mensagens como contexto.
- **Sem chave, limite gratuito esgotado ou erro da IA:** volta sozinha para as respostas prontas
  (palavras-chave) e, se nada servir, oferece mandar a pergunta para a Lili no WhatsApp.
- O site continua estático; só `/api/sofi` roda no servidor (`adapter: vercel()` em `astro.config.mjs`).
  Para testar a IA localmente: crie `site/.env` com `GEMINI_API_KEY=...` e rode `npm run dev`
  (`astro preview` não roda a função).
- Convite aparece 6 s depois de entrar, uma vez por sessão (`sessionStorage`). Posição arrastada
  fica em `localStorage` (`sofi-posicao`).
- Mascote atual é provisório (`SofiMascote.astro`). Para trocar por imagem, substitua o SVG por
  `<Image>` nos dois lugares em `Sofi.astro`.

## 8. SEO e métricas

- `Base.astro` gera title, description, canonical, hreflang pt/en, Open Graph e JSON-LD `Person`.
- Sitemap automático (`@astrojs/sitemap`). Vercel Web Analytics só em produção; cliques
  importantes usam `data-evento="..."` (WhatsApp, currículo, e-mail).

## 9. Como conferir antes de entregar

1. `npm run build` sem erro.
2. Página inicial e um case em 1440 px e 390 px, temas escuro e claro, pt e en.
3. Nada vazando na largura no celular (`document.documentElement.scrollWidth <= innerWidth`).
4. Galeria: setas, miniaturas, "Rolar página", modal abre/fecha (Esc).
5. Sofi: abre, responde, arrasta, fecha com Esc.

---

## 10. Próxima evolução planejada: projetos automáticos a partir do GitHub (NÃO implementado)

**Como era no portfólio antigo** (`../../Portifolio/script.js`, função que chama a API do GitHub):
no navegador, buscava `https://api.github.com/users/Eliana100/repos?per_page=100`, filtrava os
repositórios com o tópico **`portfolio`**, usava o tópico `ux` para separar design de dev e pegava a
capa em `https://raw.githubusercontent.com/<usuário>/<repo>/main/capa.png`.

> A dona chama a tag de "portifolio". O código antigo procura `portfolio`. Aceite **os dois**.

**Como fazer aqui (recomendado: na hora do build, não no navegador):**

1. **Loader de conteúdo** em `src/content.config.ts`: uma coleção `github` com um loader que,
   no build, chama `GET https://api.github.com/users/Eliana100/repos?per_page=100&sort=pushed`
   (com `Authorization: Bearer ${process.env.GITHUB_TOKEN}` se existir, para não bater no limite
   de 60 pedidos/hora) e guarda só os repositórios com tópico `portfolio` ou `portifolio`.
2. **Campos do GitHub → projeto:** `name` → slug, `description` → resumo, `html_url` →
   `links.codigo`, `homepage` → `links.site`, `topics` → `stack` e `area` (`ux`/`design` →
   design), `language`, `pushed_at` → ano. Capa: `capa.png` na raiz do repo; se não existir,
   use a prévia social do GitHub (`https://opengraph.githubassets.com/1/<usuário>/<repo>`).
   Imagens remotas exigem `image: { domains: ["raw.githubusercontent.com", "opengraph.githubassets.com"] }`
   em `astro.config.mjs`.
3. **Mesclar com os .md locais:** se existir `src/content/projetos/pt/<slug>.md`, ele manda
   (texto do case, galeria). Repositórios sem .md entram como cartão simples que leva ao GitHub
   (ou um case curto gerado a partir do README).
4. **Atualizar sozinho:** criar um *Deploy Hook* na Vercel e um GitHub Action com `schedule`
   (ex.: 1x por dia) que chama o hook. Assim, marcar um repo com o tópico faz ele aparecer no
   site no dia seguinte, sem mexer no código.
5. **Cuidados:** repositórios privados não aparecem; tratar falha da API sem quebrar o build
   (usar só os .md locais); manter textos alternativos nas capas.

## 11. Pendências conhecidas (do lado da dona)

- Confirmar URL do LinkedIn (`/in/elianaalmeida` vs `/in/eliana-almeida`) em `config.ts`.
- Usuário do Discord e texto do depoimento da professora do PROA em `config.ts`.
- Currículo novo em PDF em `public/`.
- Itens `COMPLETAR`/`CONFIRMAR` nos .md (Zirig/Ziric, links do Figma, resultados, equipe do Moove:
  README diz 4, currículo antigo 7, página Sobre do Moove mostra 8).
- Foto do topo tem só 336 px de largura (fica um pouco suave em telas grandes): trocar por uma
  versão maior quando houver.
- Amplifique: ano. O site (amplifiquestudio.com) saiu do ar, então o case não tem link.
- Nova Fit é só estudo de caso de design (sem código, sem cliente): não descrever como site desenvolvido.
- Depois: domínio próprio, Search Console, páginas por serviço para SEO, versão em espanhol,
  imagem final da Sofi.
