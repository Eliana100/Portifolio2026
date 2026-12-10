---
titulo: Quadra Livre
resumo: Aplicação web full stack para reservar quadras esportivas, com verificação de horários disponíveis em tempo real.
tipo: Bootcamp · Escola Atlântico Avanti
ano: "2026"
papel: Desenvolvedora full stack · módulo de Reservas
equipe: Squad 05
area: dev
stack: [React, Vite, React Router, Axios, JavaScript, Node.js, Express, Prisma, PostgreSQL, Git e GitHub]
capa: ../../../assets/projetos/quadra-livre/capa.webp
capaAlt: "Página inicial do Quadra Livre: título “Reserve quadras esportivas online” sobre fundo verde, com os botões Reservar agora e Criar conta grátis."
galeria:
  - src: ../../../assets/projetos/quadra-livre/home.webp
    alt: "Página inicial do Quadra Livre: chamada para reservar quadras, vantagens, como funciona em três passos e perguntas frequentes."
  - src: ../../../assets/projetos/quadra-livre/login.webp
    alt: "Tela de login com e-mail e senha."
  - src: ../../../assets/projetos/quadra-livre/quadras.webp
    alt: "Lista de quadras disponíveis com busca e filtro por esporte."
  - src: ../../../assets/projetos/quadra-livre/quadra.webp
    alt: "Página de uma quadra de futsal com o botão Reservar esta quadra."
  - src: ../../../assets/projetos/quadra-livre/reserva.webp
    alt: "Formulário de reserva com data, horário de início e horário de término."
  - src: ../../../assets/projetos/quadra-livre/reserva-disponibilidade.webp
    alt: "Formulário de reserva preenchido, mostrando a verificação dos horários já reservados na data escolhida."
  - src: ../../../assets/projetos/quadra-livre/minhas-reservas.webp
    alt: "Tela Minhas Reservas com os próximos jogos, o botão Cancelar reserva e o histórico de partidas."
links:
  site: https://quadra-livre-tfv6.vercel.app/
  codigo: https://github.com/Squad-5-Bootcamp-Avanti
ordem: 2
---

## Contexto

O Quadra Livre foi desenvolvido em equipe durante o Bootcamp de Desenvolvimento Full Stack da Escola Atlântico Avanti. É uma plataforma para encontrar quadras de futsal, tênis, vôlei e beach tennis e reservar horários online, sem conflito de agenda.

## Meu papel

Fui responsável pelo **módulo de Reservas**: as interfaces e os fluxos de agendamento e de gerenciamento das reservas, e a integração entre o front-end e a API.

## O que eu fiz

- Componente de calendário e seleção de horários.
- Tela de reserva e fluxo de criação do agendamento.
- Verificação de disponibilidade em tempo real.
- Listagem e histórico de reservas do usuário.
- Fluxo de cancelamento de reservas.
- Validações de formulário e mensagens de erro.
- `reservationService.js`, o serviço que integra o front-end à API.

## O que aprendi

Integração com APIs REST, componentização, gerenciamento de estado e de fluxos de usuário, validação de formulários e desenvolvimento colaborativo com Git e GitHub.

## Resultado

A aplicação está publicada e funcionando na Vercel, com cadastro, login, busca de quadras, reserva com verificação de disponibilidade e cancelamento.
