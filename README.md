# MENTALIS

Plataforma educacional cognitiva estruturada (Next.js 14 + TypeScript + Tailwind + Prisma + PostgreSQL) com autenticação JWT e RBAC.

## Stack

- Next.js 14 (App Router)
- TypeScript
- TailwindCSS (tema dark padrão via CSS variables)
- Prisma ORM
- PostgreSQL
- JWT (cookie httpOnly) + RBAC

## Requisitos

- Node.js 20+ e npm
- PostgreSQL 14+

## Setup

1) Instale dependências:

```bash
npm install
```

2) Crie `.env` baseado em `.env.example`:

- `DATABASE_URL`
- `JWT_SECRET`
- `OWNER_PASSWORD`

3) Gere client Prisma e rode migrações:

```bash
npm run prisma:generate
npm run prisma:migrate
```

4) Seed do OWNER (primeiro deploy / DB vazia):

```bash
npm run db:seed
```

Isso cria automaticamente o usuário:

- `id`: `001`
- `nickname`: `Natan`
- `role`: `OWNER`
- `xp`: `999999`
- **senha**: hash bcrypt de `OWNER_PASSWORD`

## Rodar

```bash
npm run dev
```

Abra `http://localhost:3000`.

## Rotas principais (API)

- Auth:
  - `POST /api/auth/login`
  - `POST /api/auth/logout`
  - `GET /api/auth/me`
- Admin (protegido por middleware + RBAC):
  - `GET /api/admin/users`
  - `PATCH /api/admin/users/:id/block`
  - `PATCH /api/admin/users/:id/role` (somente OWNER)
  - `GET /api/admin/logs`
  - `POST /api/admin/medals/award`
- Conteúdo:
  - `GET/POST /api/books`
  - `GET/POST /api/books/:id/chapters`
  - `GET/POST /api/books/:id/tests`
  - `POST /api/tests/submit`
  - `GET/POST /api/medals`
  - `GET/POST /api/chat/messages?room=global`
  - `GET /api/xp/logs`

## Regras implementadas

- Tema **dark padrão**, alternância com persistência em `localStorage` e transição 300ms.
- JWT em cookie httpOnly (`mentalis_token`).
- RBAC via permissões internas por cargo.
- **Somente OWNER altera cargos**.
- **OWNER protegido**: não pode ser bloqueado nem rebaixado (guard aplicado nos endpoints admin).
- Provas: ao submeter, se nota \< 5 e não for OWNER → `blocked_until = agora + 10h`.

