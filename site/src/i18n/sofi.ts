/**
 * Falas da Sofi, a assistente do site.
 * Para mudar uma resposta, edite o texto aqui. Para criar uma pergunta nova,
 * copie um item de "perguntas" e troque o id, a pergunta, as palavras-chave e a resposta.
 *
 * - palavras: termos que, se a pessoa digitar, levam a esta resposta (sem acento, minúsculo).
 * - acoes: botões que aparecem embaixo da resposta.
 *   Destinos especiais: "whatsapp-vaga", "whatsapp-orcamento", "curriculo", "#projetos" etc.
 */
import type { Idioma } from "./ui";

export type AcaoSofi = { rotulo: string; destino: string };
export type PerguntaSofi = {
  id: string;
  pergunta: string;
  palavras: string[];
  resposta: string[];
  acoes?: AcaoSofi[];
};

export const sofi: Record<
  Idioma,
  {
    nome: string;
    papel: string;
    abrir: string;
    fechar: string;
    arrastar: string;
    convite: string;
    saudacao: string[];
    sugestoes: string;
    maisPerguntas: string;
    campo: string;
    enviar: string;
    digitando: string;
    naoSei: string[];
    naoSeiAcao: string;
    avisoIA: string;
    mensagemWhatsapp: string;
    perguntas: PerguntaSofi[];
  }
> = {
  pt: {
    nome: "Sofi",
    papel: "Assistente da Lili",
    avisoIA: "Respostas digitadas usam IA (Google Gemini) e podem errar. Não envie dados pessoais.",
    abrir: "Abrir conversa com a Sofi, assistente da Lili",
    fechar: "Fechar conversa",
    arrastar: "Arraste para mudar a Sofi de lugar",
    convite:
      "Está com dúvida se a Lili é a profissional que você procura? Me mande sua pergunta que eu te ajudo a conhecer um pouco mais dela.",
    saudacao: [
      "Oi, eu sou a Sofi, assistente pessoal da Lili (Eliana Silva). ✦",
      "Se estiver com dúvidas, pode falar comigo. Ou, melhor ainda, entre em contato direto com ela: a Lili vai adorar te conhecer e apresentar o nosso trabalho.",
    ],
    sugestoes: "Perguntas frequentes",
    maisPerguntas: "Quer saber mais alguma coisa?",
    campo: "Escreva sua pergunta…",
    enviar: "Enviar",
    digitando: "Sofi está digitando",
    naoSei: [
      "Essa eu ainda não sei responder. 🙈",
      "Mas a Lili sabe! Posso levar sua pergunta para ela pelo WhatsApp, já escrita.",
    ],
    naoSeiAcao: "Perguntar para a Lili",
    mensagemWhatsapp: "Olá, Eliana! Vim pelo seu portfólio e tenho uma pergunta:\n\n",
    perguntas: [
      {
        id: "vagas",
        pergunta: "Ela está aberta a vagas?",
        palavras: ["vaga", "estagio", "junior", "contrat", "emprego", "disponivel", "oportunidade", "clt", "recrut"],
        resposta: [
          "Sim! A Lili está aberta a vagas de estágio e de desenvolvedora júnior, com foco em front-end.",
          "Hoje ela é Jovem Aprendiz no time de Platform Engineering da Serasa e estuda Engenharia de Software na Cruzeiro do Sul.",
        ],
        acoes: [
          { rotulo: "Falar sobre uma vaga", destino: "whatsapp-vaga" },
          { rotulo: "Baixar currículo", destino: "curriculo" },
        ],
      },
      {
        id: "freelance",
        pergunta: "Ela faz projetos freelance?",
        palavras: ["freela", "freelance", "servico", "projeto para", "identidade", "logo", "marca", "site", "landing", "wordpress", "interface", "app", "redes sociais", "post"],
        resposta: [
          "Faz, sim. A Lili atende empresas e marcas em três frentes:",
          "• Identidade visual: logotipo, paleta, tipografia e manual de marca.\n• Sites e landing pages: do Figma ao site publicado, em código ou WordPress.\n• Interfaces de produto: fluxos e telas para apps e sistemas web.",
          "Peças para redes sociais entram junto com os projetos de identidade visual.",
        ],
        acoes: [{ rotulo: "Pedir orçamento", destino: "whatsapp-orcamento" }],
      },
      {
        id: "preco",
        pergunta: "Quanto custa um projeto?",
        palavras: ["preco", "valor", "custa", "orcamento", "cobra", "quanto", "pagamento"],
        resposta: [
          "Depende do tamanho do projeto e do prazo, por isso não existe tabela fixa.",
          "Você conta o que precisa e a Lili envia uma proposta por escrito com escopo, prazo e valor. Sem compromisso.",
        ],
        acoes: [{ rotulo: "Pedir orçamento", destino: "whatsapp-orcamento" }],
      },
      {
        id: "tecnologias",
        pergunta: "Quais tecnologias ela usa?",
        palavras: ["tecnologia", "stack", "ferramenta", "linguagem", "react", "java", "javascript", "html", "css", "figma", "sql", "node", "back"],
        resposta: [
          "No dia a dia: HTML, CSS, JavaScript, Figma, Git e GitHub, sempre com acessibilidade (WCAG).",
          "Já usou em projetos: React, WordPress, Supabase, Bootstrap, Design System e AWS.",
          "Está estudando: Java, Node.js com Express, APIs REST, PostgreSQL e MySQL. O objetivo dela é se tornar full stack.",
        ],
        acoes: [{ rotulo: "Ver a seção Sobre", destino: "#sobre" }],
      },
      {
        id: "projetos",
        pergunta: "Que projetos ela já fez?",
        palavras: ["projeto", "portfolio", "trabalho", "case", "moove", "zirig", "quadra", "amplifique", "lunna", "exemplo"],
        resposta: [
          "Os principais:",
          "• Moove: SaaS de planejamento financeiro para viagens, que ela criou e liderou.\n• Quadra Livre: app full stack de reserva de quadras, onde ela fez o módulo de Reservas (React + API).\n• Zirig Hair: identidade visual completa para um salão (cliente real).\n• Amplifique Estúdio: site em WordPress para um estúdio de podcast (cliente real).",
          "Cada case mostra o problema, o papel dela e as decisões que tomou.",
        ],
        acoes: [{ rotulo: "Ver projetos", destino: "#projetos" }],
      },
      {
        id: "processo",
        pergunta: "Como funciona trabalhar com ela?",
        palavras: ["funciona", "processo", "etapa", "prazo", "entrega", "como trabalha"],
        resposta: [
          "São quatro etapas:",
          "1. Conversa: ela entende o negócio, o público e o objetivo.\n2. Proposta: escopo, prazo e valor por escrito.\n3. Criação: entregas parciais para você aprovar.\n4. Entrega: arquivos finais e orientação de uso.",
        ],
        acoes: [{ rotulo: "Começar uma conversa", destino: "whatsapp-orcamento" }],
      },
      {
        id: "local",
        pergunta: "Ela atende fora de São Paulo?",
        palavras: ["onde", "cidade", "sao paulo", "remoto", "remota", "fora", "outro estado", "exterior", "presencial", "hibrido"],
        resposta: [
          "Sim. A Lili mora em São Paulo e atende projetos freelance de forma remota para o Brasil inteiro e para fora do país.",
          "Para vagas, é só contar o modelo (presencial, híbrido ou remoto) na mensagem.",
        ],
        acoes: [{ rotulo: "Falar com a Lili", destino: "whatsapp-vaga" }],
      },
      {
        id: "formacao",
        pergunta: "Qual é a formação dela?",
        palavras: ["formacao", "faculdade", "graduacao", "curso", "certifica", "aws", "formada", "estuda", "estudo"],
        resposta: [
          "Ela cursa Engenharia de Software na Cruzeiro do Sul.",
          "Também tem a certificação AWS Cloud Practitioner, concluiu o Transforma-se da Serasa e a formação full stack Java do Instituto PROA, e está na trilha de IA da Ada DiverseDev (até abril de 2027).",
        ],
        acoes: [{ rotulo: "Ver trajetória", destino: "#sobre" }],
      },
    ],
  },

  en: {
    nome: "Sofi",
    papel: "Lili's assistant",
    avisoIA: "Typed answers use AI (Google Gemini) and may be wrong. Please don't share personal data.",
    abrir: "Open chat with Sofi, Lili's assistant",
    fechar: "Close chat",
    arrastar: "Drag to move Sofi around",
    convite:
      "Wondering if Lili is the professional you're looking for? Send me your question and I'll help you get to know her a little better.",
    saudacao: [
      "Hi, I'm Sofi, Lili's (Eliana Silva's) personal assistant. ✦",
      "If you have any questions, you can ask me. Or even better, reach out to her directly: Lili would love to meet you and show you our work.",
    ],
    sugestoes: "Frequently asked",
    maisPerguntas: "Anything else you'd like to know?",
    campo: "Type your question…",
    enviar: "Send",
    digitando: "Sofi is typing",
    naoSei: [
      "I don't know how to answer that one yet. 🙈",
      "But Lili does! I can take your question to her on WhatsApp, already written.",
    ],
    naoSeiAcao: "Ask Lili",
    mensagemWhatsapp: "Hi, Eliana! I found your portfolio and have a question:\n\n",
    perguntas: [
      {
        id: "vagas",
        pergunta: "Is she open to job offers?",
        palavras: ["job", "intern", "junior", "hire", "hiring", "position", "role", "available", "opportunit", "recruit"],
        resposta: [
          "Yes! Lili is open to internships and junior developer roles, focused on front-end.",
          "She currently works as a Young Apprentice on Serasa's Platform Engineering team and studies Software Engineering at Cruzeiro do Sul.",
        ],
        acoes: [
          { rotulo: "Talk about a role", destino: "whatsapp-vaga" },
          { rotulo: "Download resume", destino: "curriculo" },
        ],
      },
      {
        id: "freelance",
        pergunta: "Does she take freelance work?",
        palavras: ["freelance", "service", "brand", "identity", "logo", "website", "site", "landing", "wordpress", "interface", "app", "social"],
        resposta: [
          "She does. Lili works with companies and brands on three fronts:",
          "• Brand identity: logo, palette, typography and brand guidelines.\n• Websites and landing pages: from Figma to a live site, in code or WordPress.\n• Product interfaces: flows and screens for apps and web systems.",
          "Social media pieces come as part of brand identity projects.",
        ],
        acoes: [{ rotulo: "Request a quote", destino: "whatsapp-orcamento" }],
      },
      {
        id: "preco",
        pergunta: "How much does a project cost?",
        palavras: ["price", "cost", "quote", "budget", "rate", "how much", "charge", "payment"],
        resposta: [
          "It depends on the project's size and timeline, so there's no fixed price list.",
          "Tell her what you need and Lili will send a written proposal with scope, timeline and price. No commitment.",
        ],
        acoes: [{ rotulo: "Request a quote", destino: "whatsapp-orcamento" }],
      },
      {
        id: "tecnologias",
        pergunta: "What technologies does she use?",
        palavras: ["tech", "stack", "tool", "language", "react", "java", "javascript", "html", "css", "figma", "sql", "node", "back"],
        resposta: [
          "Day to day: HTML, CSS, JavaScript, Figma, Git and GitHub, always with accessibility (WCAG) in mind.",
          "Used in projects: React, WordPress, Supabase, Bootstrap, Design Systems and AWS.",
          "Currently learning: Java, Node.js with Express, REST APIs, PostgreSQL and MySQL. Her goal is to become a full-stack developer.",
        ],
        acoes: [{ rotulo: "See the About section", destino: "#sobre" }],
      },
      {
        id: "projetos",
        pergunta: "What projects has she done?",
        palavras: ["project", "portfolio", "work", "case", "moove", "zirig", "quadra", "amplifique", "lunna", "example"],
        resposta: [
          "The main ones:",
          "• Moove: a financial planning SaaS for travel, which she created and led.\n• Quadra Livre: a full-stack court booking app, where she built the Bookings module (React + API).\n• Zirig Hair: a full brand identity for a hair salon (real client).\n• Amplifique Estúdio: a WordPress website for a podcast studio (real client).",
          "Each case study shows the problem, her role and the decisions she made.",
        ],
        acoes: [{ rotulo: "See projects", destino: "#projetos" }],
      },
      {
        id: "processo",
        pergunta: "What's it like to work with her?",
        palavras: ["process", "work with", "step", "timeline", "deadline", "delivery", "how does"],
        resposta: [
          "There are four steps:",
          "1. Conversation: she learns about the business, the audience and the goal.\n2. Proposal: scope, timeline and price in writing.\n3. Creation: partial deliveries for your approval.\n4. Delivery: final files and usage guidance.",
        ],
        acoes: [{ rotulo: "Start a conversation", destino: "whatsapp-orcamento" }],
      },
      {
        id: "local",
        pergunta: "Does she work outside São Paulo?",
        palavras: ["where", "city", "sao paulo", "brazil", "remote", "abroad", "outside", "on-site", "onsite", "hybrid", "timezone"],
        resposta: [
          "Yes. Lili lives in São Paulo, Brazil, and works remotely on freelance projects for clients across Brazil and abroad.",
          "For job roles, just mention the work model (on-site, hybrid or remote) in your message.",
        ],
        acoes: [{ rotulo: "Talk to Lili", destino: "whatsapp-vaga" }],
      },
      {
        id: "formacao",
        pergunta: "What's her education?",
        palavras: ["education", "degree", "college", "university", "course", "certif", "aws", "study", "studies"],
        resposta: [
          "She's studying Software Engineering at Cruzeiro do Sul.",
          "She's also AWS Certified Cloud Practitioner, completed Serasa's Transforma-se program and Instituto PROA's full-stack Java course, and is in Ada DiverseDev's AI track (until April 2027).",
        ],
        acoes: [{ rotulo: "See her journey", destino: "#sobre" }],
      },
    ],
  },
};
