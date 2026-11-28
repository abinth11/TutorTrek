# Contributing to TutorTrek

Thank you for considering contributing to **TutorTrek**! We welcome bug reports, feature proposals, documentation improvements, and pull requests. By participating in this project, you agree to keep discussions constructive, respectful, and focused on improving the learning experience.

---

## Reporting Issues & Suggesting Features

Before opening a new issue, please search existing issues to avoid duplicates. When creating one, use the repository's issue templates:

- **Bug Report:** [`.github/ISSUE_TEMPLATE/bug_report.md`](./.github/ISSUE_TEMPLATE/bug_report.md) — include steps to reproduce, expected vs. actual behavior, and environment details.
- **Feature Request:** [`.github/ISSUE_TEMPLATE/feature_request.md`](./.github/ISSUE_TEMPLATE/feature_request.md) — describe the problem you are solving and the proposed learner, instructor, or admin workflow.

---

## Getting Started Locally

TutorTrek is split into two packages (`client/` and `server/`) rather than a single root `package.json`.

1. **Fork and clone** the repository:

   ```bash
   git clone https://github.com/<your-username>/TutorTrek.git
   cd TutorTrek
   ```

2. **Install dependencies** in both `server/` and `client/`:

   ```bash
   cd server && npm install
   cd ../client && npm install
   ```

3. **Set up environment files** using the templates:

   ```bash
   cp server/.env.example server/.env
   cp client/.env.example client/.env
   ```

4. **Seed local data** (requires MongoDB and Redis running locally):

   ```bash
   cd server
   npm run seed
   ```

5. **Run both apps**:
   - Backend: `cd server && npm run dev` (default port `4000`)
   - Frontend: `cd client && npm start` (default port `3000`; if busy, use `PORT=3001 npm start` and update `ORIGIN_PORT` in `server/.env`)

See [README.md](./README.md) for the full list of environment variables, seeded demo accounts, and Docker instructions.

---

## Development Workflow

1. **Sync with `master`** and create a descriptive feature or fix branch:

   ```bash
   git checkout master
   git pull origin master
   git checkout -b feat/your-feature-name
   ```

   Suggested branch prefixes: `feat/`, `fix/`, `docs/`, `refactor/`, `chore/`, `security/`.

2. **Keep changes scoped and clean:**
   - Follow the backend Clean Architecture boundaries under `server/src/` (`adapters/`, `app/`, `frameworks/`).
   - Keep local seed scripts and JSON fixtures strictly inside `server/seeds/` — never place mock or seed data inside `server/src/` or `client/src/`.
   - Preserve existing API contracts unless an intentional, documented backend + frontend change is part of the PR.
   - Use accessible HTML semantics, visible focus states, and responsive layouts across desktop and mobile viewports.

3. **Write clear commit messages** using Conventional Commits where helpful:

   ```text
   feat(client): add removable filter chips to course catalog
   fix(server): handle missing Redis connection gracefully
   docs: update local seeding instructions in README
   ```

4. **Push your branch** to your fork and open a Pull Request targeting **`master`**.

---

## Pre-PR Verification Checklist

Before submitting a pull request, please verify:

- [ ] Your branch is up to date with `master` and has no merge conflicts.
- [ ] Frontend TypeScript compiles cleanly:
  ```bash
  cd client && npx tsc --noEmit
  ```
- [ ] Backend TypeScript compiles cleanly:
  ```bash
  cd server && npx tsc --noEmit
  ```
- [ ] Changes have been tested locally against the running backend (including loading, empty, error, and populated UI states where applicable).
- [ ] No `.env` files, credentials, API keys, or unrelated lockfile/scratch changes are included in the diff.
- [ ] Sensitive values (tokens, passwords, email secrets) are never logged to the console.
- [ ] Documentation (`README.md`, `.env.example`, or comments) is updated if you added or changed scripts, routes, or environment variables.

---

## Code Style

- Prefer clear, descriptive variable, component, and function names.
- Keep components and use cases focused; extract reusable helpers when logic is shared.
- Respect the existing TypeScript, ESLint, and Prettier configurations in `client/` and `server/`.
- Avoid introducing unnecessary dependencies when existing packages already cover the need.
