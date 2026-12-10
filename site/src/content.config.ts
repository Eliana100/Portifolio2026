import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/**
 * Cada projeto é um arquivo .md em src/content/projetos/<idioma>/<nome>.md
 * O mesmo nome de arquivo nas pastas pt/ e en/ liga as duas versões.
 */
const projetos = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projetos" }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      resumo: z.string(),
      tipo: z.string(),
      ano: z.string().optional(),
      papel: z.string(),
      equipe: z.string().optional(),
      area: z.enum(["dev", "design", "dev-design"]),
      stack: z.array(z.string()),
      capa: image().optional(),
      capaAlt: z.string().optional(),
      // Para projetos sem imagem: lista de arquivos exibida como "editor de código".
      arquivos: z.array(z.string()).optional(),
      galeria: z
        // Para vídeo: `video` é o caminho em public/ (ex.: /videos/x.mp4) e `src` é a capa do vídeo.
        .array(z.object({ src: image(), alt: z.string(), legenda: z.string().optional(), video: z.string().optional() }))
        .default([]),
      links: z
        .object({
          codigo: z.string().url().optional(),
          site: z.string().url().optional(),
          figma: z.string().url().optional(),
          docs: z.string().url().optional(),
          privado: z.boolean().optional(),
        })
        .default({}),
      destaque: z.boolean().default(false),
      ordem: z.number(),
      rascunho: z.boolean().default(false),
    }),
});

export const collections = { projetos };
