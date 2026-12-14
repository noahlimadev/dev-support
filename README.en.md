## English Version (`README.en.md`)

# 🎫 DevSupport — Ticket Management System

[🇧🇷 Leia em Português](./README.md)

> **Live Demo:** [Access Deployed Application](https://devsupport.noah-lima.com)

---

## 📋 What the Project Does

**DevSupport** is a full-stack platform for creating, tracking, and managing technical support tickets. The system was designed to simulate a real-world helpdesk environment featuring Role-Based Access Control (RBAC), bot protection, and automated database maintenance.

### 🏗️ Architecture

The application follows a **decoupled, fully containerized Client-Server architecture** orchestrated with Docker Compose:

* **Front-end (SPA):** Built with React, Vite, and TypeScript, served in production by a lightweight **Nginx** container handling static assets and SPA routing.
* **Back-end (REST API):** Built with Node.js, Express, and TypeScript using a layered structure (routes, controllers, validation schemas, and utilities), communicating with the database via **Prisma ORM**.
* **Database:** **PostgreSQL** persisted via Docker volumes (`pgdata`), configured with a healthcheck to ensure database readiness before the API runs automated migrations (`prisma migrate deploy`).
* **Branch Strategy:**
  * `main`: Configured for local execution and development (`localhost`).
  * `projeto-deploy`: Production-ready branch tailored for cloud hosting, featuring **Cloudflare Turnstile (CAPTCHA)** enforcement, an automated **Cron Job** to clean up demo client accounts, and UI expiration notices.

### ✨ Key Features

* **Authentication & Role-Based Access Control (RBAC):** Secure sign-up and login with hashed passwords, JWT authentication, and distinct permissions for `CLIENT` and `ADMIN` roles.
* **Complete Ticket Management:**
  * Create tickets with title, description, and priority levels (`LOW`, `MEDIUM`, `HIGH`, `URGENT`).
  * Track and update ticket statuses (`OPEN`, `IN_PROGRESS`, `CLOSED`).
  * Cascading deletes (`onDelete: Cascade`) maintaining database referential integrity.
* **Anti-Bot Protection (Cloudflare Turnstile):** *Managed* mode CAPTCHA integrated into registration and login flows, enforced through both front-end widget tokens and server-side verification against Cloudflare's `siteverify` API.
* **End-to-End Payload Validation:** Strongly typed **Zod** schemas validating incoming requests before database execution.
* **Internationalization (i18n):** Native bilingual UI support (**English** and **Portuguese**).
* **Automated Maintenance (Deploy):** Scheduled task powered by `node-cron` that automatically purges demo `CLIENT` accounts older than 7 days while keeping the default `ADMIN` account intact.

---

## 🛠️ Tech Stack

**Front-end:**
* React, TypeScript, Vite
* Tailwind CSS
* React Router DOM
* Cloudflare Turnstile (`@marsidev/react-turnstile`)
* Nginx (production web server)

**Back-end:**
* Node.js, Express, TypeScript
* Prisma ORM & PostgreSQL
* Zod (schema validation)
* JSON Web Token (JWT) & Bcrypt
* `node-cron` (task scheduling)

**Infrastructure & DevOps:**
* Docker & Docker Compose (Multi-stage builds)

---

## 🚀 How to Install and Run Locally

### Prerequisites
* [Docker](https://www.docker.com/) and **Docker Compose** installed on your machine.

### Step-by-Step Setup

1. **Clone the repository and select the desired branch:**
   ```bash
   git clone https://github.com/noahlimadev/dev-support.git
   cd dev-support

   # For standard local development:
   git checkout main

   # Fill in the .env file according to the .env.example file and run
   docker compose up -d --build