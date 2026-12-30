# Prisma ORM with Neon

This package uses Prisma ORM 8 with PostgreSQL. Its data contract is
[`src/prisma/contract.prisma`](src/prisma/contract.prisma), and its runtime
client is [`src/prisma/db.ts`](src/prisma/db.ts).

This switches the application configuration; it does not migrate existing
MongoDB data into PostgreSQL.

## Use the client from `apps/web`

The package exports the client as `@repo/db`. Import it only from server-side
code, such as a Server Component, Route Handler, or Server Action:

```typescript
import { db } from "@repo/db";
```

Next.js transpiles the shared package via `transpilePackages`. For the web app
runtime, put `DATABASE_URL` in `apps/web/.env.local` as well; Next.js loads
environment files from the app directory. Do not prefix this secret with
`NEXT_PUBLIC_`.

## Configure the database

Copy [`.env.example`](.env.example) to `.env` and set `DATABASE_URL` to the
connection string from your Neon project. Keep the URL private; `.env` is
ignored by Git.

`prisma.config.ts` loads `.env` and supplies `DATABASE_URL` to Prisma commands.
The runtime client reads the same variable.

## Edit and emit the contract

Add or change models in `src/prisma/contract.prisma`. After editing, regenerate
the companion contract artifacts:

```sh
pnpm contract:emit
```

The generated `src/prisma/contract.json` and `src/prisma/contract.d.ts` are
used by the typed PostgreSQL client.

## Database commands

From this package directory:

```sh
pnpm exec prisma db init
pnpm exec prisma migration status
```

The `db init` command connects to the configured database and initializes its
schema. This package currently models `User` with an auto-incrementing integer
ID and maps it to the `users` table.
