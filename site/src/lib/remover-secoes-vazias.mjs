/**
 * Plugin do Markdown: esconde títulos (##) que ainda não têm texto embaixo,
 * por exemplo quando a seção só tem um comentário <!-- COMPLETAR -->.
 * Assim dá para deixar o esqueleto do case pronto e preencher aos poucos.
 */
const ehVazio = (no) =>
  (no.type === "text" && !no.value.trim()) ||
  no.type === "comment" ||
  (no.type === "raw" && /^\s*(<!--[\s\S]*?-->\s*)*$/.test(no.value));

const ehTitulo = (no) => no.type === "element" && /^h[1-3]$/.test(no.tagName);

export default function removerSecoesVazias() {
  return (arvore) => {
    const filhos = arvore.children;
    for (let i = filhos.length - 1; i >= 0; i--) {
      if (!ehTitulo(filhos[i])) continue;
      let j = i + 1;
      while (j < filhos.length && ehVazio(filhos[j])) j++;
      const proximo = filhos[j];
      const vazia = !proximo || (ehTitulo(proximo) && proximo.tagName <= filhos[i].tagName);
      if (vazia) filhos.splice(i, 1);
    }
  };
}
