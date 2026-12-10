---
titulo: Moove
resumo: SaaS de planejamento financeiro para viagens e intercâmbio. Mostra quanto custa, em quanto tempo e como juntar o dinheiro.
tipo: Produto próprio · MVP
ano: "2026"
papel: Founder, Product Lead e desenvolvedora front-end
equipe: 4 pessoas  # CONFIRMAR: o README lista 4, o currículo antigo dizia 7 e a página Sobre do Moove mostra 8
area: dev-design
stack: [HTML, CSS, JavaScript, Supabase, PostgreSQL, OAuth Google, VLibras, Figma]
capa: ../../../assets/projetos/moove/capa.webp
capaAlt: Página inicial do Moove com o título "Planeje sua viagem do seu jeito" e o formulário de cálculo com origem, destino, viajantes, estilo de viagem e hospedagem.
galeria:
  - src: ../../../assets/projetos/moove/home.webp
    alt: "Página inicial completa do Moove: formulário de cálculo, benefícios e chamadas para o cadastro."
  - src: ../../../assets/projetos/moove/sobre.webp
    alt: "Página Sobre do Moove, com o propósito, a missão, a visão e a equipe do projeto."
  - src: ../../../assets/projetos/moove/login.webp
    alt: "Tela de login do Moove com entrada por e-mail e por contas sociais."
  - src: ../../../assets/projetos/moove/cadastro.webp
    alt: "Tela de cadastro do Moove."
  - src: ../../../assets/projetos/moove/recuperar-senha.webp
    alt: "Tela de recuperação de senha do Moove."
  - src: ../../../assets/projetos/moove/resultado.webp
    alt: "Resultado do planejamento para a Disney: valor necessário (R$ 15.800), prazo em meses, lugares para visitar e opções de transporte na cidade."
links:
  docs: https://github.com/moove-oficial-transforma-se-Serasa/moove_docs
  privado: true
  # COMPLETAR: link do MVP publicado (o endereço do GitHub Pages está fora do ar)
  # COMPLETAR: link do protótipo no Figma, se puder ser público
destaque: true
ordem: 1
---

## Contexto

O Moove nasceu durante o Transforma-se, programa de formação da Serasa. Criei o produto, montei a equipe e conduzi o projeto do conceito ao MVP apresentado no evento final.

## O problema

Viajar para fora ou fazer intercâmbio é caro e pouco transparente para a maioria dos brasileiros:

- **Custos difíceis de prever:** passaporte, visto e custo de vida no destino.
- **Falta de organização financeira:** não existe uma meta clara de quanto guardar por mês.
- **Informação espalhada:** dezenas de abas abertas e planilhas desorganizadas.

## O que eu fiz

- **Produto:** conceito, roadmap do MVP e priorização das funcionalidades.
- **Design:** benchmarking, pesquisa com usuários, Design System e protótipos de alta fidelidade no Figma.
- **Marca:** identidade visual e peças para redes sociais.
- **Código:** front-end em HTML, CSS e JavaScript puro e integração com o Supabase.

## Funcionalidades do MVP

1. Calculadora de custos com passagem, documentação e custo de vida.
2. Login por e-mail, Google, Facebook ou Apple.
3. Painel para salvar planos, destinos favoritos e acompanhar metas.
4. Roteiro com sugestões de lugares e gasto diário estimado.
5. Compartilhamento de planos para viagens em grupo.

## Decisões

- **Supabase em vez de um servidor próprio:** banco PostgreSQL e autenticação prontos, com custo baixo para um MVP.
- **Design System com variáveis CSS:** cores, espaçamentos e componentes consistentes sem depender de framework.
- **Planos e metas salvos:** a pessoa planeja por meses antes de viajar, então o produto precisa fazer ela voltar.
- **VLibras integrado:** acessibilidade em Libras desde a primeira versão.

<!-- COMPLETAR: alguma decisão difícil que você tomou como PO (algo que cortou do MVP, por exemplo) -->

## Resultado

MVP funcional apresentado no Transforma-se. O código é privado. A documentação pública está no GitHub.

<!-- COMPLETAR: algum número ou retorno (feedback da banca, pessoas que testaram, próximos passos) -->

## O que aprendi

<!-- COMPLETAR: 2 ou 3 frases suas. Ex.: o que aprendeu liderando a equipe, o que faria diferente -->
