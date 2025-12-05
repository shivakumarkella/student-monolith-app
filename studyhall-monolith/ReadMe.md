# Student Management System — Monolithic Architecture

This repository encapsulates a **single-tier, consolidated application footprint** delivering CRUD operations for student management. The monolithic deployment model centralizes all functional modules — API, business logic, and data access — into a unified runtime artifact.

---

## 📌 Business Objective

This implementation operationalizes a **baseline system architecture** designed for rapid feature velocity, simplified CI/CD pipelines, and minimized operational overhead. It serves as the control benchmark for comparative analysis against a microservices-oriented solution.

---

## 🏗 Architecture Overview

- **Single deployable Node.js + Express application**
- **Shared database layer** (MySQL)
- **Tightly-coupled business modules**
- **Synchronous in-process communication**
- **One lifecycle, one deployable artifact**

---

## 📂 Functional Scope

- Create, Read, Update, Delete student records
- Centralized authentication (optional / simplified)
- Server-rendered or API-only delivery model
- Single \`.env\` and database connection

---

## 🎯 Key Value Proposition

- Streamlined development and deployment pipeline
- Reduced cognitive load for engineering teams
- Lower operational TCO (Total Cost of Ownership)
- Ideal for MVP, PoC, or small-team environments

---

## 🚀 Getting Started

\`\`\`bash
npm install
npm run dev
\`\`\`

---

## 🧩 Tech Stack

- Node.js
- Express
- TypeScript
- MySQL / Prisma

---

## 🔍 Purpose in Study

This monolith is intentionally scoped to contrast with the microservices implementation, enabling an apples-to-apples comparison on:

- Team scalability
- Operational overhead
- Deployment governance
- Domain boundary isolation
"""

file_path = "/mnt/data/README_Monolithic_Student_App.md"
with open(file_path, "w", encoding="utf-8") as f:
    f.write(markdown_content)

print("Markdown file 'README_Monolithic_Student_App.md' created successfully.")
