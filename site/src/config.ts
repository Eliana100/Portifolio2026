/**
 * Dados pessoais e links usados no site inteiro.
 * Altere aqui e o site todo se atualiza.
 * Deixe um campo vazio ("") para esconder o item correspondente.
 */
export const pessoa = {
  nome: "Eliana Silva",
  apelido: "Lili",
  nomeCompleto: "Eliana Almeida Nunes da Silva",
  cidade: "São Paulo, SP",
  email: "nunessilva347@gmail.com",
  whatsapp: "5511978888283", // só números, com DDI 55 e DDD
  linkedin: "https://www.linkedin.com/in/elianaalmeida/", // CONFIRMAR: o README do Moove usa /in/eliana-almeida
  github: "https://github.com/Eliana100",
  discord: "", // COMPLETAR: seu usuário do Discord (ex.: "lili.dev"). Vazio = não aparece.
};

/**
 * Currículos em PDF: coloque os arquivos dentro da pasta public/.
 * Enquanto o arquivo não existir, o botão de currículo não aparece.
 */
export const curriculo = {
  pt: "curriculo-eliana-silva.pdf",
  en: "resume-eliana-silva.pdf", // se não existir, usa o PDF em português
};

/** Mensagens prontas do WhatsApp, separadas por público. */
export const mensagensWhatsapp = {
  pt: {
    recrutador:
      "Olá, Eliana! Vi seu portfólio e gostaria de conversar sobre uma vaga.\n\nEmpresa:\nVaga:\nModelo (presencial/híbrido/remoto):",
    cliente:
      "Olá, Eliana! Vi seu portfólio e gostaria de um orçamento.\n\nNome:\nEmpresa ou marca:\nServiço (identidade visual, site, interface, redes sociais):\nO que você precisa:\nPrazo desejado:",
  },
  en: {
    recrutador:
      "Hi, Eliana! I saw your portfolio and would like to talk about a position.\n\nCompany:\nRole:\nWork model (on-site/hybrid/remote):",
    cliente:
      "Hi, Eliana! I saw your portfolio and would like a quote.\n\nName:\nCompany or brand:\nService (brand identity, website, interface, social media):\nWhat you need:\nDesired deadline:",
  },
};

export const linkWhatsapp = (mensagem: string) =>
  `https://wa.me/${pessoa.whatsapp}?text=${encodeURIComponent(mensagem)}`;

/**
 * Depoimento exibido no site. Deixe "texto" vazio para esconder a seção.
 * COMPLETAR: cole aqui a recomendação da sua professora do PROA (texto do LinkedIn).
 */
export const depoimento = {
  texto: "",
  autora: "", // nome da professora
  cargo: { pt: "Professora · Instituto PROA", en: "Instructor · Instituto PROA" },
  link: "", // link da recomendação ou do perfil dela (opcional)
};
