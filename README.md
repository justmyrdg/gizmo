# Gizmo Twist Rubik's Cube Timer

## Run locally

Use PostgreSQL and a supported Node.js release (22.22.3+ on 22.x, 24.15.0+ on 24.x, or 26.x). Install both npm workspaces with `npm ci` from the repository root. Use npm 11.21.3 when updating the lockfile so the security override for Prisma's Effect dependency is applied across workspaces.

On a new machine, connect with `psql -U postgres -d postgres` and create a dedicated application role and database once:

```sql
CREATE ROLE gizmotwist_app LOGIN;
\password gizmotwist_app
CREATE DATABASE gizmotwist OWNER gizmotwist_app;
```

Copy `server/.env.example` to `server/.env` and set the role password there. The local development database on the original machine is already configured. From the repository root:

```sh
npm run db:migrate
npm run dev
```

Open [localhost:5635](http://localhost:5635) and register an account. The Angular dev server proxies `/api` to Express on port 5637. The timer stores completed solves and DNFs in PostgreSQL under the signed-in account.

## Architecture and verification

The Ionic pages in `src/app/` are the MVC views. Express routes in `server/src/routes.ts` dispatch to controllers for validation and HTTP responses. The models in `server/src/models/` use Prisma Client for accounts, sessions, solve history, and statistics.

Edit the data model in `server/prisma/schema.prisma`. The API workspace generates its client during installation. After changing the schema, run `npm run generate -w @gizmotwist/api`. Review and version migration SQL in `server/prisma/migrations/`, including PostgreSQL check constraints. Apply pending migrations with `npm run db:migrate`. Both the CLI and API read the existing `PG*` settings or a PostgreSQL `DATABASE_URL`.

For another database already initialized by the original SQL runner, first run `npm exec -w @gizmotwist/api -- prisma migrate diff --from-config-datasource --to-schema prisma/schema.prisma --exit-code` against this baseline version. Once the schemas match and the original `001_initial.sql` is recorded, run `npm exec -w @gizmotwist/api -- prisma migrate resolve --applied 0001_initial` once. Fresh databases use `npm run db:migrate` directly.

- `npm run lint` checks the application and backend.
- `npm test -- --configuration=ci --browsers=ChromeHeadless` runs the frontend specs.
- `npm run test:api` runs HTTP integration tests against the configured, migrated database using temporary accounts.
- `npm run build` builds the web app and compiles the API. Then `npm run api:start` serves both at [localhost:5637](http://localhost:5637). For deployment, terminate HTTPS and set `NODE_ENV=production` so session cookies require HTTPS.

## Project Description
The Rubik's Cube is a captivating 3D puzzle. The goal is to align the colors on each side by twisting and turning the cube. Strategies have been developed over time, leading to speedcubing expertise. It's a globally popular puzzle that has captivated enthusiasts of all ages for decades.
Engaging with the Rubik's Cube offers several reasons why addressing various aspects of health is crucial. The Rubik's Cube offers a range of benefits, including mental agility, cognitive growth, improved coordination, and the development of memory skills. The integrated timer allows users to monitor their progress, identify improvement areas, and set personal development goals. By incorporating these aspects, Rubik's Cube application provides a holistic approach to enhancing physical and mental well-being.
The team aims to design and develop a mobile application that would provide users experience of solving the iconic Rubik's Cube puzzle by providing a specialized timer with additional features and functionalities. For the development of the project, tools such as the Ionic framework, SASS, Typescript and Angular.
## Sustainable Development Goal 3 (SDG 3)
Rubik’s cube contributes to Sustainable Development Goal 3 (SDG 3), which is part of the United Nations' global agenda to ensure healthy lives and promote well-being for all at all ages. It aims to address various aspects of health by promoting mental stimulation, cognitive development, hand-eye coordination, muscle memory, and photographic memory through engaging with the Rubik's Cube. Solving the cube enhances motor skills, coordination, and memory abilities, while the timer application allows users to track progress and analyze strategies for personal growth and development. By integrating these elements, the application fosters physical and mental well-being.

![image](https://github.com/justmyr92/gizmotwist/assets/91595529/cd92421a-7a3f-4639-988f-45cc8c915904)


## Technology Stacks
* HTML
* SCSS / CSS
* JavaScript / TypeScript
* Ionic Framework
* Visual Studio Code
## Team
* Justmyr Gutierrez
* Crystal Kaye Ambrocio
* Erica Jane De Guzman

