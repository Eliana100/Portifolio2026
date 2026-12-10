---
titulo: K-Pop Management System
resumo: Sistema em Java para gerenciar bandas, integrantes e managers, com regras de negócio e relatórios.
tipo: Projeto de estudo · Java
# ano: ""  # COMPLETAR
papel: Desenvolvedora
equipe: Projeto individual
area: dev
stack: [Java 17, Programação orientada a objetos]
arquivos: [Main.java, Banda.java, Membro.java, Manager.java, README.md]
links:
  codigo: https://github.com/Eliana100/K-Pop-Management-System
ordem: 7
---

## Contexto

Projeto para praticar programação orientada a objetos em Java, com um tema de que eu gosto.

## O que o sistema faz

- Cadastra integrantes, managers e bandas.
- A banda reúne seus integrantes e um manager.
- Calcula a média de idade dos integrantes.
- Gera relatórios da banda.

## Regras de negócio

- A idade do integrante precisa ser maior que zero.
- O manager precisa ter mais de 18 anos.
- Salários não podem ser negativos.
- O ano de estreia não pode estar no futuro.

## Próximos passos

- Classe base `Pessoa` para integrantes e managers.
- Salvar os dados em CSV ou banco de dados.
- Menu interativo no terminal.

## Como rodar

```bash
javac *.java
java Main
```
