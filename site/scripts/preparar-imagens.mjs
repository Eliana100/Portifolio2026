/**
 * Converte as imagens originais (pasta ../../Portifolio/img) em WebP leves
 * dentro de src/assets. Rode com: npm run imagens
 *
 * Para adicionar uma imagem nova: coloque o original na pasta de origem e
 * acrescente uma linha na lista IMAGENS abaixo.
 */
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ORIGEM = path.resolve(raiz, "../../Portifolio/img");
const RAIZ_REBRANDING = path.resolve(raiz, "..");
const DESTINO = path.resolve(raiz, "src/assets");

// [arquivo de origem, destino relativo a src/assets, opções]
// crop: "topo" recorta o começo de prints de página inteira em 16:10.
const IMAGENS = [
  ["moove-1-home.png", "projetos/moove/capa.webp", { crop: "topo" }],
  // Galeria: páginas inteiras, sem corte. O visualizador rola as telas compridas.
  ["moove-1-home.png", "projetos/moove/home.webp"],
  ["moove-2-sobre.png", "projetos/moove/sobre.webp"],
  ["moove-3-login.png", "projetos/moove/login.webp"],
  ["moove-4-cadastro.png", "projetos/moove/cadastro.webp"],
  ["moove-5-recuperar-senha.png", "projetos/moove/recuperar-senha.webp"],
  ["moove-6-resultado-calculo.png", "projetos/moove/resultado.webp"],
  ["zirighair-1-celular.png", "projetos/zirighair/capa.webp"],
  ["zirighair-2-cartao.png", "projetos/zirighair/cartao.webp"],
  ["zirighair-3-sacolas.png", "projetos/zirighair/sacolas.webp"],
  ["zirighair-4-camisetas.png", "projetos/zirighair/camisetas.webp"],
  ["zirighair-5-caderneta.png", "projetos/zirighair/caderneta.webp"],
  ["zirighair-7-storys.png", "projetos/zirighair/stories.webp"],
  ["zirighair-8-instagram.png", "projetos/zirighair/instagram.webp"],
  ["thermokids.svg", "projetos/thermokids/capa.webp"],
  ["capa_lunna.svg", "projetos/lunna/capa.webp"],
  ["Matérias_Mapas.svg", "projetos/lunna/telas.webp"],
  ["capa_novafit.svg", "projetos/nova-fit/capa.webp"],
];

const LARGURA_MAX = 1600;

async function converter(origem, destino, opcoes = {}) {
  const entrada = path.join(ORIGEM, origem);
  if (!existsSync(entrada)) {
    console.warn(`  ⚠ não encontrado: ${origem}`);
    return;
  }
  const saida = path.join(DESTINO, destino);
  await mkdir(path.dirname(saida), { recursive: true });

  let img = sharp(entrada, { density: 144, limitInputPixels: false });
  const { width, height } = await img.metadata();

  if (opcoes.crop === "topo") {
    const alturaCorte = Math.min(height, Math.round(width / 1.6));
    img = img.extract({ left: 0, top: 0, width, height: alturaCorte });
  }

  await img
    .resize({ width: LARGURA_MAX, withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(saida);
  console.log(`  ✓ ${destino}`);
}

/** Avatar 3D em preto e branco sobre fundo rosa, no mesmo estilo da foto. */
async function prepararAvatar() {
  const entrada = path.join(ORIGEM, "meuavatar3D.png");
  if (!existsSync(entrada)) return;
  const LARGURA = 720;
  const ALTURA = 816; // mesma proporção da foto (336 × 381)
  const ROSA = { r: 255, g: 77, b: 141, alpha: 1 };

  const pessoa = await sharp(entrada)
    .resize({ width: LARGURA, height: ALTURA, fit: "cover", position: "top" })
    .grayscale()
    .linear(1.15, -10) // um pouco mais de contraste, como na foto
    .png()
    .toBuffer();

  await mkdir(path.join(DESTINO, "pessoal"), { recursive: true });
  await sharp({ create: { width: LARGURA, height: ALTURA, channels: 4, background: ROSA } })
    .composite([{ input: pessoa }])
    .webp({ quality: 85 })
    .toFile(path.join(DESTINO, "pessoal/avatar.webp"));
  console.log("  ✓ pessoal/avatar.webp");
}

async function prepararFoto() {
  const entrada = path.join(RAIZ_REBRANDING, "eu_foto_portifolio.png");
  if (!existsSync(entrada)) return;
  await mkdir(path.join(DESTINO, "pessoal"), { recursive: true });
  await sharp(entrada).webp({ quality: 90 }).toFile(path.join(DESTINO, "pessoal/foto.webp"));
  console.log("  ✓ pessoal/foto.webp");
}

/** Imagem de compartilhamento (LinkedIn, WhatsApp): public/og.png, 1200 × 630. */
async function prepararImagemCompartilhar() {
  const foto = path.join(DESTINO, "pessoal/foto.webp");
  if (!existsSync(foto)) return;
  const retrato = await sharp(foto).resize({ height: 450 }).png().toBuffer();
  const { width: larguraRetrato } = await sharp(retrato).metadata();
  const svg = `
  <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <rect width="1200" height="630" fill="#050505"/>
    <text x="80" y="170" fill="#ff4d8d" font-family="Consolas, monospace" font-size="26">/* oi, eu sou a Eliana */</text>
    <text x="80" y="270" fill="#f4f4f4" font-family="Montserrat, Arial, Helvetica, sans-serif" font-weight="700" font-size="72">ELIANA SILVA</text>
    <text x="80" y="340" fill="#a6a6a6" font-family="Montserrat, Arial, Helvetica, sans-serif" font-size="32">Desenvolvedora front-end</text>
    <text x="80" y="386" fill="#a6a6a6" font-family="Montserrat, Arial, Helvetica, sans-serif" font-size="32">e designer UI</text>
    <text x="80" y="482" fill="#f4f4f4" font-family="Montserrat, Arial, Helvetica, sans-serif" font-size="24">Estágio · Júnior · Freelance</text>
  </svg>`;
  await sharp(Buffer.from(svg))
    .composite([{ input: retrato, left: 1200 - 80 - larguraRetrato, top: 90 }])
    .png()
    .toFile(path.resolve(raiz, "public/og.png"));
  console.log("  ✓ public/og.png");
}

console.log("Preparando imagens…");
for (const [origem, destino, opcoes] of IMAGENS) {
  await converter(origem, destino, opcoes);
}
await prepararAvatar();
await prepararFoto();
await prepararImagemCompartilhar();
console.log("Pronto.");
