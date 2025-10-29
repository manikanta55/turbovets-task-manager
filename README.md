# 🛡️ TurboVets Secure Task Management System

A full-stack **role-based task management app** built using a **modular Nx monorepo** with **NestJS**, **Angular**, **TailwindCSS**, and **SQLite**.  
Designed to demonstrate *security, scalability, and architectural discipline* — focusing on **JWT authentication**, **RBAC enforcement**, and **organization-scoped access control**.

---

## 🚀 Features

### 🔐 Authentication & Authorization
- Real **JWT-based login system** with access and refresh tokens.
- **Password hashing** using bcrypt.
- **Role-based access control (RBAC)** for `ORG_ADMIN` and `ORG_USER`.
- Requests protected by `JwtAuthGuard` and `RolesGuard`.

### 🧩 Multi-Organization Structure
- Users belong to organizations.
- Tasks are scoped by organization (admins see all, users see own).

### ✅ Core Functionalities
- **User management** (Admin-only)
- **Task CRUD** (Create, Read, Update, Delete)
- **Secure access control** per user and organization.
- **Audit logging** for key actions (optional extension).

### 💅 Frontend (Angular + Tailwind)
- Responsive **login page**.
- Persistent session (JWT stored in `localStorage`).
- Interceptor automatically attaches token to every request.
- Simple task dashboard to view and manage tasks.

---

## ⚙️ Tech Stack

| Layer        | Technology / Library                     |
|---------------|------------------------------------------|
| Backend       | NestJS + TypeORM + Passport-JWT + SQLite |
| Frontend      | Angular 17 (Standalone) + TailwindCSS     |
| Authentication| JWT (Access + Refresh)                    |
| RBAC          | Role-based decorators + Guards            |
| Database      | SQLite (dev) / PostgreSQL (optional)      |
| Monorepo      | Nx Workspace                              |

---

## 🧠 System Design Overview

### Authentication Flow
1. User logs in with email & password.
2. NestJS validates credentials → issues `access_token` & `refresh_token`.
3. Angular stores `access_token` in `localStorage`.
4. Interceptor automatically adds `Authorization: Bearer <token>` to API calls.
5. Guards validate and attach user payload to `req.user`.

### Access Control
- **ORG_ADMIN:** Full control — can manage users and tasks in their org.
- **ORG_USER:** Can only view & manage their own tasks.

### Data Visibility
- Task queries are scoped by `organizationId` and `createdBy.id`.
- Prevents data leakage across organizations.

---
