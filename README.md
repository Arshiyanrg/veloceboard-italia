# ⚡ VeloceBoard Italia — AI-Powered Bilingual (EN / IT) Agile Sprint & Client Portal

[![Live Demo](https://img.shields.io/badge/Live_Demo-GitHub_Pages-14b8a6?style=for-the-badge&logo=github)](https://arshiyanrg.github.io/veloceboard-italia/)
[![Next.js 14](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React 18](https://img.shields.io/badge/React-18-38bdf8?style=for-the-badge&logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06b6d4?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)

> **🌐 Live Interactive Demo / Demo Interattiva Live:** [**https://Arshiyanrg.github.io/veloceboard-italia/**](https://Arshiyanrg.github.io/veloceboard-italia/)

---

## 🇬🇧 English Overview

**VeloceBoard Italia** is a modern, bilingual (**English / Italiano**) full-stack Agile Sprint & Digital Agency Client Portal engineered with **Next.js 14 (App Router)**, **React 18**, **Tailwind CSS**, and hardened **REST API endpoints**. Designed for fast-moving product teams and Italian digital agencies, it combines real-time Kanban deliverable tracking, EUR sprint budget analytics, and an interactive **AI Sprint Architect**.

### ✨ Key Features
- **🧠 AI Sprint Architect**: Generates structured full-stack deliverables, tech stack tags, priority tiers, and `€ EUR` sprint budget estimates from natural-language client goals in English or Italian.
- **🌍 Instant Bilingual EN/IT i18n**: Zero-reload language switching between **English (`EN`)** and **Italiano (`IT`)** across KPIs, Kanban stages, filters, and AI workflows (`src/lib/i18n.js`).
- **⚡ Next.js 14 REST API**: Clean App Router Route Handlers for CRUD sprint deliverables (`GET`, `POST`, `PATCH`, `DELETE` in `src/app/api/tasks/route.js`) and AI sprint synthesis (`POST /api/ai-plan`) with server-side input sanitization.
- **🛡️ Security Headers**: Hardened HTTP response headers configured in `next.config.mjs` (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`).

---

## 🇮🇹 Panoramica in Italiano

**VeloceBoard Italia** è un portale full-stack bilingue (**Italiano / Inglese**) per la gestione di sprint Agile e clienti di agenzie digitali, sviluppato con **Next.js 14 (App Router)**, **React 18**, **Tailwind CSS** e **REST API**. Combina una bacheca Kanban reattiva, metriche KPI in tempo reale con stime budget in Euro (`€`) e un modulo **Architetto Sprint IA**.

### ✨ Funzionalità Principali
- **🧠 Architetto Sprint IA (`AI Sprint Architect`)**: Trasforma gli obiettivi del cliente in attività full-stack strutturate con stack tecnologico, priorità e stima del valore in `€ EUR`.
- **🌍 Localizzazione Istantanea EN/IT (`Instant Bilingual EN/IT i18n`)**: Cambio lingua immediato tra **Italiano** e **Inglese** per l'intera interfaccia utente e per i suggerimenti generati dall'IA.
- **⚡ API REST Next.js 14**: Endpoint App Router dedicati (`/api/tasks` e `/api/ai-plan`) con validazione e sanitizzazione lato server contro payload non validi.
- **🛡️ Security Headers HTTP**: Configurazione di sicurezza integrata in `next.config.mjs` per proteggere l'applicazione web da clickjacking e MIME sniffing.

---

## 🗂️ Project Architecture

```text
veloceboard-italia/
├── docs/
│   └── index.html                 # Standalone interactive Live Demo (GitHub Pages)
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── ai-plan/route.js   # POST AI Sprint Architect synthesis endpoint
│   │   │   └── tasks/route.js     # GET / POST / PATCH / DELETE Kanban tasks REST API
│   │   └── page.jsx               # Next.js 14 Client Portal & Kanban UI
│   └── lib/
│       └── i18n.js                # English & Italian localization dictionary
├── next.config.mjs                # Next.js configuration & HTTP Security Headers
└── package.json                   # Project dependencies & scripts
```

---

## 🚀 Quick Start / Avvio Rapido

```bash
# 1. Clone the repository
git clone https://github.com/Arshiyanrg/veloceboard-italia.git
cd veloceboard-italia

# 2. Install dependencies
npm install

# 3. Start the Next.js development server
npm run dev
```

Open `http://localhost:3000` in your browser, or explore the instant zero-install demo at **[https://Arshiyanrg.github.io/veloceboard-italia/](https://Arshiyanrg.github.io/veloceboard-italia/)**.

---

## 👨‍💻 Author / Autore

**Arshiya Negahdar** — Full-Stack Web Developer (*Next.js, React, JavaScript, Tailwind CSS & AI-Powered Workflows*)
- 🔗 **LinkedIn**: [linkedin.com/in/arshiya-negahdar](https://www.linkedin.com/in/arshiya-negahdar/)
- 💻 **GitHub**: [@Arshiyanrg](https://github.com/Arshiyanrg)
