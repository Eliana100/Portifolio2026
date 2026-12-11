// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";
import removerSecoesVazias from "./src/lib/remover-secoes-vazias.mjs";

export default defineConfig({
  // Troque pelo endereço definitivo quando tiver o domínio próprio.
  site: "https://eliana-silva-site.vercel.app",
  trailingSlash: "ignore",
  i18n: {
    defaultLocale: "pt",
    locales: ["pt", "en"],
    routing: { prefixDefaultLocale: false },
  },
  // O OneDrive atrapalha o aviso de "arquivo mudou" do Windows: a checagem periódica
  // garante que o servidor de desenvolvimento atualize sozinho. Pode remover se
  // o projeto sair do OneDrive.
  vite: {
    server: { watch: { usePolling: true, interval: 400 } },
  },
  markdown: {
    rehypePlugins: [removerSecoesVazias],
  },
  // Site estático; só /api/sofi roda no servidor da Vercel (guarda a chave do Gemini).
  adapter: vercel({ maxDuration: 30 }),
  integrations: [
    sitemap({
      i18n: { defaultLocale: "pt", locales: { pt: "pt-BR", en: "en" } },
    }),
  ],
});
