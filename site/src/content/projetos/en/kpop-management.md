---
titulo: K-Pop Management System
resumo: A Java system to manage bands, members and managers, with business rules and reports.
tipo: Study project · Java
papel: Developer
equipe: Solo project
area: dev
stack: [Java 17, Object-oriented programming]
arquivos: [Main.java, Banda.java, Membro.java, Manager.java, README.md]
links:
  codigo: https://github.com/Eliana100/K-Pop-Management-System
ordem: 6
---

## Context

A project to practice object-oriented programming in Java, built around a topic I enjoy.

## What the system does

- Registers members, managers and bands.
- A band groups its members and one manager.
- Calculates the members' average age.
- Generates band reports.

## Business rules

- A member's age must be greater than zero.
- A manager must be over 18.
- Salaries cannot be negative.
- The debut year cannot be in the future.

## Next steps

- A `Pessoa` (person) base class for members and managers.
- Save data to CSV or a database.
- Interactive terminal menu.

## How to run

```bash
javac *.java
java Main
```
