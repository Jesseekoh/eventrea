# Eventrea

Eventrea is a platform for discovering and attending events. It allows you to find events that match your interests, register for them, and receive reminders so you never miss out.

This repository is a monorepo managed with [Turborepo](https://turbo.build/repo), consisting of a backend API and a frontend web application.

## Project Structure

This monorepo includes the following core applications and packages:

### Applications
- **[`apps/api`](./apps/api/README.md)**: The backend REST API built with NestJS, Prisma, and Fastify.
- **[`apps/web`](./apps/web/README.md)**: The frontend web application built with SvelteKit.

### Packages
- **[`packages/prisma`](./packages/prisma)**: Database schema and generated Prisma client used across the applications.
- **`@repo/eslint-config`**: Shared ESLint presets.
- **`@repo/typescript-config`**: Shared tsconfig.json configurations.

## Quick Start

To get started with the project locally:

1. **Install dependencies:**
   ```sh
   pnpm install
   ```

2. **Start the development server:**
   ```sh
   pnpm dev
   ```
   This command will concurrently run the development scripts for all apps and packages in the monorepo.

For more detailed information on running the API or Web app specifically, please refer to their respective READMEs linked above.
