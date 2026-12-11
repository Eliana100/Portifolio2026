/**
 * Todos os textos fixos do site, em português e inglês.
 * Os textos dos projetos ficam em src/content/projetos/.
 */
export const idiomas = { pt: "Português", en: "English" } as const;
export type Idioma = keyof typeof idiomas;

export const rotas = {
  pt: { inicio: "/", projeto: "/projetos/" },
  en: { inicio: "/en/", projeto: "/en/projects/" },
} as const;

export const ui = {
  pt: {
    meta: {
      titulo: "Eliana Silva — Desenvolvedora front-end e designer UI",
      descricao:
        "Portfólio de Eliana Silva: desenvolvedora front-end com olhar de design, estudante de Engenharia de Software. Projetos de interfaces, sites e identidade visual. Aberta a estágio, vaga júnior e freelance.",
      cargoSchema: "Desenvolvedora front-end e designer UI",
    },
    nav: {
      pular: "Pular para o conteúdo",
      principal: "Navegação principal",
      projetos: "Projetos",
      servicos: "Serviços",
      sobre: "Sobre",
      contato: "Contato",
      menu: "Abrir menu",
      fecharMenu: "Fechar menu",
      tema: "Alternar tema claro e escuro",
      idioma: "Read in English",
      idiomaCurto: "EN",
      curriculo: "Currículo",
    },
    hero: {
      prompt: "/* oi, eu sou a Eliana */",
      titulo: "Desenvolvo interfaces do *Figma* ao *código*.",
      texto:
        "Sou Eliana Silva, desenvolvedora front-end com formação em design de interfaces. Estudo Engenharia de Software e hoje sou Jovem Aprendiz no time de Platform Engineering da Serasa.",
      verProjetos: "Ver projetos",
      verGithub: "Ver GitHub",
      baixarCurriculo: "Baixar currículo",
      fotoAlt: "Eliana Silva, em foto preto e branco sobre fundo rosa",
    },
    fatos: {
      rotulo: "Resumo profissional",
      itens: [
        { k: "Hoje", v: "Jovem Aprendiz · Serasa", d: "Time de Platform Engineering" },
        { k: "Certificação", v: "AWS Cloud Practitioner", d: "2026" },
        { k: "Graduação", v: "Engenharia de Software", d: "Cruzeiro do Sul · em curso" },
        { k: "Antes", v: "Jovem Aprendiz · Casas Bahia", d: "Interface e Design System" },
      ],
    },
    projetos: {
      kicker: "01 — Projetos",
      titulo: "Trabalhos *selecionados*",
      texto:
        "Produto próprio, cliente real e desafios de empresa. Cada case mostra o problema, o meu papel e as decisões que tomei.",
      verCase: "Ver case",
      codigo: "Código",
      site: "Site",
      figma: "Figma",
      docs: "Documentação",
      privado: "Código privado",
    },
    servicos: {
      kicker: "02 — Serviços",
      titulo: "Projetos *freelance*",
      texto:
        "Atendo empresas e marcas como freelancer enquanto concluo a graduação. Trabalho com escopos bem definidos, prazos combinados e comunicação direta.",
      exemplo: "Exemplo",
      itens: [
        {
          id: "identidade",
          titulo: "Identidade visual",
          texto: "Logotipo, paleta, tipografia e aplicações para a marca ser reconhecida em todos os pontos de contato.",
          entrega: "Manual de marca, papelaria e templates para redes sociais.",
          caso: "zirighair",
        },
        {
          id: "sites",
          titulo: "Sites e landing pages",
          texto: "Do layout no Figma ao site publicado, responsivo e acessível. Em código ou em WordPress, para você editar o conteúdo.",
          entrega: "Protótipo, site publicado e orientação de uso.",
          caso: "amplifique",
        },
        {
          id: "interfaces",
          titulo: "Interfaces de produto",
          texto: "Fluxos e telas para aplicativos e sistemas web, pensados a partir de quem usa e do objetivo do produto.",
          entrega: "Fluxo de navegação, protótipo navegável e design system.",
          caso: "moove",
        },
      ],
      extra: "Também crio peças para redes sociais dentro de projetos de identidade visual.",
      processoTitulo: "Como funciona",
      processo: [
        { t: "Conversa", d: "Entendo o negócio, o público e o objetivo." },
        { t: "Proposta", d: "Escopo, prazo e valor por escrito." },
        { t: "Criação", d: "Entregas parciais para você aprovar." },
        { t: "Entrega", d: "Arquivos finais e orientação de uso." },
      ],
      cta: "Pedir orçamento",
    },
    sobre: {
      kicker: "03 — Sobre",
      titulo: "Design + *código*",
      avatarAlt: "Avatar 3D de Eliana Silva, em preto e branco sobre fundo rosa",
      paragrafos: [
        "Comecei na programação em 2024, no Instituto PROA, com a formação full stack em Java. Lá desenvolvi o Lunna e percebi que gosto do caminho inteiro: entender o problema, desenhar a interface e escrever o código.",
        "Como Jovem Aprendiz no Grupo Casas Bahia, trabalhei em squads ágeis com engenheiros de software, documentando o Design System e aplicando acessibilidade e responsividade em fluxos de produto.",
        "Em 2026 concluí o Transforma-se, da Serasa, onde criei e liderei o Moove. Hoje estou no time de Platform Engineering da Serasa, curso Engenharia de Software e faço a trilha de IA da Ada DiverseDev.",
      ],
      objetivo:
        "Meu objetivo é me tornar desenvolvedora full stack. Hoje meu ponto forte é o front-end com olhar de design, e estou aprofundando back-end e banco de dados.",
      habilidadesTitulo: "Ferramentas",
      habilidades: [
        { grupo: "Uso no dia a dia", itens: ["HTML", "CSS", "JavaScript", "Figma", "Git e GitHub", "Acessibilidade (WCAG)"] },
        { grupo: "Já usei em projetos", itens: ["React", "WordPress", "Supabase", "Bootstrap", "Design System", "AWS"] },
        { grupo: "Estudando", itens: ["Java", "Node.js e Express", "APIs REST", "PostgreSQL", "MySQL"] },
      ],
      trajetoriaTitulo: "Trajetória",
      trajetoria: [
        { quando: "2026 — hoje", o: "Jovem Aprendiz · Serasa", d: "Time de Platform Engineering." },
        { quando: "2026 — 2027", o: "Ada DiverseDev · trilha de IA", d: "Em curso, conclusão em abril de 2027." },
        { quando: "Em curso", o: "Engenharia de Software · Cruzeiro do Sul", d: "Bacharelado, 4 anos, EAD." },
        { quando: "2026", o: "AWS Certified Cloud Practitioner", d: "Certificação de fundamentos de nuvem." },
        { quando: "2026", o: "Transforma-se · Serasa", d: "Formação em front-end. Projeto final: Moove." },
        { quando: "2024 — 2025", o: "Jovem Aprendiz · Grupo Casas Bahia", d: "Interface, Design System e acessibilidade." },
        { quando: "2024", o: "Instituto PROA · full stack Java", d: "Onde comecei. Projeto final: Lunna." },
      ],
    },
    depoimento: { kicker: "Depoimento", titulo: "O que dizem sobre mim" },
    contato: {
      kicker: "04 — Contato",
      titulo: "Vamos *conversar*?",
      texto: "Escolha o assunto e a mensagem do WhatsApp já vai pronta. Se preferir, escreva para o meu e-mail.",
      recrutador: {
        titulo: "Para recrutadores",
        texto: "Vagas de estágio e desenvolvedora júnior, com foco em front-end.",
        botao: "Falar sobre uma vaga",
      },
      cliente: {
        titulo: "Para projetos freelance",
        texto: "Identidade visual, sites, landing pages e interfaces de produto.",
        botao: "Pedir orçamento",
      },
      email: "E-mail",
      outros: "Também estou em",
      copiar: "Copiar e-mail",
      copiado: "E-mail copiado",
    },
    rodape: {
      direitos: "Eliana Silva",
    },
    caso: {
      voltar: "Todos os projetos",
      papel: "Papel",
      equipe: "Equipe",
      ano: "Ano",
      tipo: "Tipo",
      stack: "Ferramentas",
      galeria: "Imagens do projeto",
      proximo: "Próximo projeto",
      ctaTitulo: "Gostou deste *projeto*?",
      ctaTexto: "Conte o que você precisa e eu respondo pelo WhatsApp.",
    },
    naoEncontrada: {
      titulo: "Página não encontrada",
      texto: "O endereço pode ter mudado. Volte para o início e veja os projetos.",
      botao: "Voltar ao início",
    },
  },

  en: {
    meta: {
      titulo: "Eliana Silva — Front-end developer and UI designer",
      descricao:
        "Portfolio of Eliana Silva: front-end developer with a design background and Software Engineering student. Interface, website and brand identity projects. Open to internships, junior roles and freelance work.",
      cargoSchema: "Front-end developer and UI designer",
    },
    nav: {
      pular: "Skip to content",
      principal: "Main navigation",
      projetos: "Projects",
      servicos: "Services",
      sobre: "About",
      contato: "Contact",
      menu: "Open menu",
      fecharMenu: "Close menu",
      tema: "Toggle light and dark theme",
      idioma: "Ler em português",
      idiomaCurto: "PT",
      curriculo: "Resume",
    },
    hero: {
      prompt: "/* hi, I'm Eliana */",
      titulo: "I build interfaces from *Figma* to *code*.",
      texto:
        "I'm Eliana Silva, a front-end developer with a background in interface design. I study Software Engineering and currently work as a Young Apprentice on Serasa's Platform Engineering team.",
      verProjetos: "See projects",
      verGithub: "See GitHub",
      baixarCurriculo: "Download resume",
      fotoAlt: "Eliana Silva in a black and white photo on a pink background",
    },
    fatos: {
      rotulo: "Professional summary",
      itens: [
        { k: "Now", v: "Young Apprentice · Serasa", d: "Platform Engineering team" },
        { k: "Certification", v: "AWS Cloud Practitioner", d: "2026" },
        { k: "Degree", v: "Software Engineering", d: "Cruzeiro do Sul · in progress" },
        { k: "Before", v: "Young Apprentice · Casas Bahia", d: "Interface and Design System" },
      ],
    },
    projetos: {
      kicker: "01 — Projects",
      titulo: "Selected *work*",
      texto:
        "My own product, a real client and company challenges. Each case shows the problem, my role and the decisions I made.",
      verCase: "View case",
      codigo: "Code",
      site: "Website",
      figma: "Figma",
      docs: "Docs",
      privado: "Private code",
    },
    servicos: {
      kicker: "02 — Services",
      titulo: "Freelance *projects*",
      texto:
        "I work with companies and brands as a freelancer while I finish my degree. Clear scope, agreed deadlines and direct communication.",
      exemplo: "Example",
      itens: [
        {
          id: "identidade",
          titulo: "Brand identity",
          texto: "Logo, color palette, typography and applications so the brand is recognized at every touchpoint.",
          entrega: "Brand guidelines, stationery and social media templates.",
          caso: "zirighair",
        },
        {
          id: "sites",
          titulo: "Websites and landing pages",
          texto: "From the Figma layout to the published site, responsive and accessible. Hand-coded or on WordPress, so you can edit the content.",
          entrega: "Prototype, published website and usage guidance.",
          caso: "amplifique",
        },
        {
          id: "interfaces",
          titulo: "Product interfaces",
          texto: "Flows and screens for apps and web systems, designed around the people who use them and the product's goal.",
          entrega: "User flow, clickable prototype and design system.",
          caso: "moove",
        },
      ],
      extra: "I also create social media assets as part of brand identity projects.",
      processoTitulo: "How it works",
      processo: [
        { t: "Call", d: "I learn about the business, audience and goal." },
        { t: "Proposal", d: "Scope, deadline and price in writing." },
        { t: "Design", d: "Partial deliveries for your approval." },
        { t: "Handoff", d: "Final files and usage guidance." },
      ],
      cta: "Request a quote",
    },
    sobre: {
      kicker: "03 — About",
      titulo: "Design + *code*",
      avatarAlt: "3D avatar of Eliana Silva in black and white on a pink background",
      paragrafos: [
        "I started programming in 2024 at Instituto PROA, in a full stack Java program. There I built Lunna and realized I enjoy the whole path: understanding the problem, designing the interface and writing the code.",
        "As a Young Apprentice at Grupo Casas Bahia, I worked in agile squads with software engineers, documenting the Design System and applying accessibility and responsiveness to product flows.",
        "In 2026 I completed Serasa's Transforma-se program, where I created and led Moove. Today I'm on Serasa's Platform Engineering team, studying Software Engineering and taking Ada DiverseDev's AI track.",
      ],
      objetivo:
        "My goal is to become a full stack developer. Today my strength is front-end with a design eye, and I'm deepening my back-end and database skills.",
      habilidadesTitulo: "Tools",
      habilidades: [
        { grupo: "Daily use", itens: ["HTML", "CSS", "JavaScript", "Figma", "Git and GitHub", "Accessibility (WCAG)"] },
        { grupo: "Used in projects", itens: ["React", "WordPress", "Supabase", "Bootstrap", "Design System", "AWS"] },
        { grupo: "Learning", itens: ["Java", "Node.js and Express", "REST APIs", "PostgreSQL", "MySQL"] },
      ],
      trajetoriaTitulo: "Timeline",
      trajetoria: [
        { quando: "2026 — now", o: "Young Apprentice · Serasa", d: "Platform Engineering team." },
        { quando: "2026 — 2027", o: "Ada DiverseDev · AI track", d: "In progress, ends April 2027." },
        { quando: "In progress", o: "Software Engineering · Cruzeiro do Sul", d: "Bachelor's degree, 4 years, online." },
        { quando: "2026", o: "AWS Certified Cloud Practitioner", d: "Cloud fundamentals certification." },
        { quando: "2026", o: "Transforma-se · Serasa", d: "Front-end program. Final project: Moove." },
        { quando: "2024 — 2025", o: "Young Apprentice · Grupo Casas Bahia", d: "Interface, Design System and accessibility." },
        { quando: "2024", o: "Instituto PROA · full stack Java", d: "Where I started. Final project: Lunna." },
      ],
    },
    depoimento: { kicker: "Testimonial", titulo: "What people say" },
    contato: {
      kicker: "04 — Contact",
      titulo: "Let's *talk*",
      texto: "Pick a topic and the WhatsApp message comes ready. You can also email me.",
      recrutador: {
        titulo: "For recruiters",
        texto: "Internship and junior developer roles, focused on front-end.",
        botao: "Talk about a role",
      },
      cliente: {
        titulo: "For freelance projects",
        texto: "Brand identity, websites, landing pages and product interfaces.",
        botao: "Request a quote",
      },
      email: "Email",
      outros: "Also on",
      copiar: "Copy email",
      copiado: "Email copied",
    },
    rodape: {
      direitos: "Eliana Silva",
    },
    caso: {
      voltar: "All projects",
      papel: "Role",
      equipe: "Team",
      ano: "Year",
      tipo: "Type",
      stack: "Tools",
      galeria: "Project images",
      proximo: "Next project",
      ctaTitulo: "Like this *project*?",
      ctaTexto: "Tell me what you need and I'll reply on WhatsApp.",
    },
    naoEncontrada: {
      titulo: "Page not found",
      texto: "The address may have changed. Go back home to see the projects.",
      botao: "Back to home",
    },
  },
} as const;

export const t = (idioma: Idioma) => ui[idioma];
