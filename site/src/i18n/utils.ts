import { getCollection, type CollectionEntry } from "astro:content";
import { existsSync } from "node:fs";
import path from "node:path";
import { curriculo } from "../config";
import { rotas, type Idioma } from "./ui";

export type Projeto = CollectionEntry<"projetos">;

/** "pt/moove" -> "moove" */
export const slugDe = (projeto: Projeto) => projeto.id.split("/").slice(1).join("/");

export async function projetosPorIdioma(idioma: Idioma) {
  const todos = await getCollection(
    "projetos",
    (p) => p.id.startsWith(`${idioma}/`) && !p.data.rascunho,
  );
  return todos.sort((a, b) => a.data.ordem - b.data.ordem);
}

export const urlProjeto = (idioma: Idioma, slug: string) => `${rotas[idioma].projeto}${slug}/`;

/** Endereço equivalente da página atual no outro idioma. */
export function urlOutroIdioma(idioma: Idioma, slugProjeto?: string) {
  const outro: Idioma = idioma === "pt" ? "en" : "pt";
  return slugProjeto ? urlProjeto(outro, slugProjeto) : rotas[outro].inicio;
}

/** Caminho público do currículo, ou null se o PDF ainda não estiver em public/. */
export function urlCurriculo(idioma: Idioma): string | null {
  const publico = path.resolve(process.cwd(), "public");
  const preferido = curriculo[idioma];
  if (preferido && existsSync(path.join(publico, preferido))) return `/${preferido}`;
  if (curriculo.pt && existsSync(path.join(publico, curriculo.pt))) return `/${curriculo.pt}`;
  return null;
}

/** "Vamos *conversar*?" -> "Vamos <strong>conversar</strong>?" (texto vem só do ui.ts). */
export const destacar = (texto: string) =>
  texto
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/\*(.+?)\*/g, "<strong>$1</strong>");
