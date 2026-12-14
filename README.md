# 🎫 DevSupport — Sistema de Gestão de Chamados (Tickets)

[🌐 Read in English](./README.en.md)

> **Link do Deploy:** [Acessar Aplicação Online](https://devsupport.noah-lima.com)

---

## 📋 O que o projeto faz

O **DevSupport** é uma plataforma full-stack para abertura, acompanhamento e gerenciamento de chamados de suporte técnico. O sistema foi projetado para simular um ambiente real de atendimento com controle de acesso baseado em papéis (*RBAC*), proteção contra bots e automação de manutenção de banco de dados.

### 🏗️ Arquitetura Utilizada

A aplicação segue uma arquitetura **Cliente-Servidor desacoplada e totalmente containerizada** via Docker Compose:

* **Front-end (SPA):** Construído com React, Vite e TypeScript, servido em produção por um container **Nginx** leve e otimizado, responsável pelo roteamento da SPA e entrega dos arquivos estáticos.
* **Back-end (API REST):** Desenvolvido em Node.js com Express e TypeScript, estruturado em camadas (rotas, controladores, schemas de validação e utilitários), comunicando-se com o banco de dados via **Prisma ORM**.
* **Banco de Dados:** **PostgreSQL** persistido em volume Docker (`pgdata`), com verificação de integridade (*healthcheck*) antes da inicialização da API e aplicação automática de migrations (`prisma migrate deploy`).
* **Estratégia de Branches:**
  * `main`: Versão voltada para execução e testes em ambiente local (`localhost`), com configurações simplificadas para desenvolvimento.
  * `projeto-deploy`: Versão preparada para hospedagem em produção, incluindo validação rigorosa de **Cloudflare Turnstile (CAPTCHA)**, política de retenção/limpeza automática de contas de demonstração via **Cron Job** e avisos na interface.

### ✨ Funcionalidades

* **Autenticação e Controle de Acesso (RBAC):** Cadastro e login com senhas criptografadas, emissão de tokens JWT e diferenciação de permissões entre usuários `CLIENT` e `ADMIN`.
* **Gestão Completa de Chamados (Tickets):**
  * Criação de tickets com título, descrição e nível de prioridade (`LOW`, `MEDIUM`, `HIGH`, `URGENT`).
  * Acompanhamento e atualização de status (`OPEN`, `IN_PROGRESS`, `CLOSED`).
  * Exclusão em cascata (`onDelete: Cascade`) garantindo integridade referencial no banco.
* **Proteção Anti-Bot (Cloudflare Turnstile):** Integração de CAPTCHA no modo *Managed* nas rotas de registro e login, com validação dupla (widget no front-end + verificação server-side na API `siteverify` da Cloudflare).
* **Validação de Dados Ponta a Ponta:** Schemas tipados com **Zod** no back-end garantindo contratos seguros antes de qualquer operação no banco.
* **Internacionalização (i18n):** Suporte bilíngue nativo (**Português** e **Inglês**) na interface.
* **Automação de Manutenção (Deploy):** Tarefa agendada com `node-cron` que remove automaticamente contas de demonstração (`CLIENT`) após o período configurado (7 dias), preservando a conta padrão de administrador (`ADMIN`).

---

## 🛠️ Tecnologias Utilizadas

**Front-end:**
* React, TypeScript, Vite
* Tailwind CSS
* React Router DOM
* Cloudflare Turnstile (`@marsidev/react-turnstile`)
* Nginx (servidor web em produção)

**Back-end:**
* Node.js, Express, TypeScript
* Prisma ORM & PostgreSQL
* Zod (validação de schemas)
* JSON Web Token (JWT) & Bcrypt
* `node-cron` (agendamento de rotinas)

**Infraestrutura & DevOps:**
* Docker & Docker Compose (Multi-stage builds)

---

## 🚀 Como Instalar e Rodar Localmente

### Pré-requisitos
* [Docker](https://www.docker.com/) e **Docker Compose** instalados na máquina.

### Passo a passo

1. **Clone o repositório e escolha a branch desejada:**
   ```bash
   git clone https://github.com/noahlimadev/dev-support.git
   cd dev-support

   # Para rodar a versão local padrão:
   git checkout main

   # Preencha o .env de acordo com o .env.example e rode
   docker compose up -d --build