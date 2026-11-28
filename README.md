# TutorTrek

TutorTrek is a full-stack e-learning platform that connects learners with verified instructors. Learners can discover courses by topic, level, and price, watch structured video lessons alongside study materials, quizzes, and lesson discussions, and enroll in free or paid courses. Instructors can apply with credentials, publish courses and lessons once verified, and manage enrolled learners, while administrators oversee instructor verification, catalog categories, and platform analytics.

---

## Key Features

### Learner & Public Experience
- **Course Discovery:** Searchable catalog (`/courses`) with URL-synced filters for topic, difficulty level, price (free/paid), and sorting, plus removable filter chips and clear loading, empty, and retry states.
- **Learning Workspace:** Structured lesson player powered by Video.js with lesson outlines, downloadable PDF study materials (`react-pdf`), interactive lesson quizzes, and per-lesson discussion threads.
- **Verified Instructor Directory:** Browse verified instructors (`/tutors`) with specialty filters, published course counts, and detailed instructor profiles.
- **Branded Experience:** Unified public pages (Home, Courses, Tutors, Community, About, Contact) with a custom TutorTrek brand mark and pre-hydration/Suspense splash screen.
- **Separate Auth Flows:** Dedicated learner sign-in and registration (`/login`, `/register`) with JWT access + rotating refresh tokens, Formik/Yup validation, and optional Google OAuth (rendered only when a valid Google Client ID is configured).

### Instructor Experience
- **Instructor Application & Verification:** Dedicated registration (`/instructors/register`) with profile photo and qualification certificate uploads, reviewed by administrators before publishing access is enabled.
- **Course & Lesson Management:** Create and edit courses, upload video lessons and attachments, build lesson quizzes, view enrolled students, and track enrollments and revenue in the instructor dashboard.

### Admin Console
- **Instructor Review Queue:** Inspect instructor applications and uploaded certificates, approve or reject requests, and manage blocked accounts.
- **Platform Management:** Manage learners, course categories, published courses, contact inquiries, and revenue/enrollment analytics charts (ApexCharts).

---

## Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend (`client/`)** | React 18, TypeScript, Redux Toolkit, `redux-persist`, React Router v6, Tailwind CSS, Formik, Yup, Video.js, `react-pdf`, ApexCharts, Stripe Elements, Socket.IO Client |
| **Backend (`server/`)** | Node.js, Express, TypeScript (Clean Architecture), Mongoose, JWT (access + rotating refresh tokens), Bcrypt, Multer, Nodemailer, Helmet, `express-rate-limit`, `express-mongo-sanitize`, Socket.IO |
| **Database & Cache** | MongoDB, Redis |
| **Media & Payments** | AWS S3 & CloudFront (`@aws-sdk/client-s3`, `@aws-sdk/client-cloudfront`, `multer-s3`), Stripe |
| **Infrastructure** | Docker, Docker Compose, Nginx (reverse proxy + WebSocket support), Certbot |

---

## Project Structure

```text
.
├── client/                     # React + TypeScript frontend
│   ├── public/                 # Static assets, SVG favicon, splash markup
│   ├── src/
│   │   ├── api/                # Axios clients, endpoints, service modules
│   │   ├── components/         # Public pages, dashboards, auth, common UI
│   │   ├── redux/              # Redux Toolkit store, slices, selectors
│   │   ├── routes.tsx          # Lazy-loaded React Router v6 routes
│   │   └── types/              # Shared frontend TypeScript interfaces
│   ├── Dockerfile              # Multi-stage frontend build
│   └── .env.example
├── server/                     # Express + TypeScript backend (Clean Architecture)
│   ├── src/
│   │   ├── adapters/           # Controllers
│   │   ├── app/                # Use cases, repository & service interfaces
│   │   ├── frameworks/         # Express routes/middlewares, MongoDB models, Redis, S3, Stripe, Socket.IO
│   │   ├── types/              # Backend TypeScript interfaces
│   │   └── app.ts              # Server entrypoint
│   ├── seeds/                  # Local development seed script & JSON fixtures
│   │   ├── data/               # categories, instructors, students, courses, contacts
│   │   └── seed.ts             # Destructive local seeder (guarded against production)
│   ├── Dockerfile              # Multi-stage backend build
│   └── .env.example
├── conf.d/                     # Nginx reverse-proxy & WebSocket configuration
├── docker-compose.yml          # Full-stack Docker Compose setup
├── CONTRIBUTING.md             # Contribution guidelines
└── LICENSE                     # MIT License
```

---

## Prerequisites

- **Node.js** 18+ and **npm**
- **MongoDB** (local instance or MongoDB Atlas connection string)
- **Redis** (local instance or managed Redis URL)
- *(Optional)* **Docker** and **Docker Compose** for containerized deployment

---

## Local Development Setup

### 1. Clone the repository

```bash
git clone https://github.com/abinth11/TutorTrek.git
cd TutorTrek
```

### 2. Install dependencies

Install dependencies separately in both `server/` and `client/`:

```bash
cd server && npm install
cd ../client && npm install
```

### 3. Configure environment variables

Copy the example files in both directories and fill in your local values:

```bash
cp server/.env.example server/.env
cp client/.env.example client/.env
```

#### Server (`server/.env`)

| Variable | Required for Local Dev | Description |
| --- | --- | --- |
| `DATABASE` / `DB_CLUSTER_URL` | Yes | MongoDB connection string (e.g. `mongodb://127.0.0.1:27017`) |
| `DB_NAME` | Yes | MongoDB database name (default: `TutorTrek`) |
| `PORT` | Yes | Backend server port (default: `4000`) |
| `NODE_ENV` | Yes | `development` or `production` |
| `ORIGIN_PORT` | Yes | Allowed frontend CORS origin (e.g. `http://localhost:3000`) |
| `REDIS_URL` | Yes | Redis connection URL (e.g. `redis://127.0.0.1:6379`) |
| `JWT_SECRET` | Yes | Secret used to sign access tokens |
| `JWT_REFRESH_SECRET` | Yes | Secret used to sign refresh tokens |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Optional | Google OAuth credentials for learner sign-in |
| `EMAIL_USERNAME` / `EMAIL_PASSWORD` / `FROM_EMAIL` | Optional | SMTP credentials for Nodemailer notifications |
| `AWS_ACCESS_KEY` / `AWS_SECRET_KEY` / `AWS_BUCKET_REGION` / `AWS_BUCKET_NAME` | Optional | AWS S3 credentials for media uploads |
| `CLOUDFRONT_DISTRIBUTION_ID` / `CLOUDFRONT_DOMAIN_NAME` | Optional | AWS CloudFront media delivery settings |
| `STRIPE_PUBLISHABLE_KEY` / `STRIPE_SECRET_KEY` | Optional | Stripe API keys for paid course checkout |

#### Client (`client/.env`)

| Variable | Required for Local Dev | Description |
| --- | --- | --- |
| `REACT_APP_API_BASE_URL` | Yes | Backend API base URL (e.g. `http://localhost:4000`; defaults to `http://localhost:4000` in development if unset) |
| `REACT_APP_REDIRECT_URI` | Yes | Frontend app URL (e.g. `http://localhost:3000`) |
| `REACT_APP_CLIENT_ID` | Optional | Google OAuth Client ID (`*.apps.googleusercontent.com`); Google sign-in UI is hidden if omitted |
| `REACT_APP_STRIPE_PUBLISHABLE_KEY` | Optional | Stripe publishable key for course checkout |

> **Tip:** Create React App reads `client/.env` at startup/build time. If you create or edit `client/.env`, restart `npm start` for changes to take effect.

### 4. Seed the local database (recommended)

Populate MongoDB with realistic local sample data and flush Redis cache in one command:

```bash
cd server
npm run seed
```

> **Note:** The seed script (`server/seeds/seed.ts`) clears and repopulates local collections using JSON fixtures in `server/seeds/data/`. It automatically refuses to run when `NODE_ENV=production`.

What gets seeded:
- 10 categories, 18 instructors (14 verified, 3 pending review, 1 blocked), 36 learners (33 active, 3 blocked)
- 24 courses (18 paid, 6 free), 192 lessons, 72 quizzes, 72 lesson discussion threads, 192 payment records, and 16 contact inquiries

#### Seeded Demo Accounts

| Role | Email | Password |
| --- | --- | --- |
| **Learner** | `student@tutortrek.com` | `Password@123` |
| **Instructor** | `elena.rostova@tutortrek.com` | `Password@123` |
| **Admin** | `admin@tutortrek.com` | `Admin@123` |

### 5. Start the development servers

In one terminal, start the backend (runs on `http://localhost:4000`):

```bash
cd server
npm run dev
```

In a second terminal, start the frontend (runs on `http://localhost:3000`):

```bash
cd client
npm start
```

> If port `3000` is already in use, run `PORT=3001 npm start` and update `ORIGIN_PORT=http://localhost:3001` in `server/.env`.

---

## Available Scripts

### Backend (`server/`)
- `npm run dev` — Start the Express API in watch mode with Nodemon
- `npm run build` — Compile TypeScript to `server/build/`
- `npm start` — Run the compiled server (`node ./build/app.js`)
- `npm run seed` — Populate local MongoDB with fixtures from `server/seeds/data/`
- `npx tsc --noEmit` — Type-check backend TypeScript without emitting files

### Frontend (`client/`)
- `npm start` — Start the React development server
- `npm run build` — Create an optimized production bundle in `client/build/`
- `npm test` — Run the test runner
- `npx tsc --noEmit` — Type-check frontend TypeScript without emitting files

---

## Docker Deployment

The repository includes multi-stage Dockerfiles (`client/Dockerfile`, `server/Dockerfile`), an Nginx configuration (`conf.d/`) with WebSocket proxying, and `docker-compose.yml` defining `client`, `server`, `redis`, `nginx`, and `certbot` services.

1. Ensure `server/.env` and `client/.env` are configured (point `REDIS_URL` to `redis://redis:6379` when running inside the Compose network).
2. Build and start the stack:

```bash
docker compose up --build
```

---

## Design & API Resources

- [Figma Design Files](https://www.figma.com/file/xSUUeK3lB9XHqBe3pg7pnM/TutorTrek?type=design&node-id=84%3A7156&t=uJ3S7XQV7OjJphmL-1)
- [Modules Specifications](https://drive.google.com/file/d/10aB7mVSsG_oG9V9wcK65orqcLoon2Dl4/view?usp=sharing)
- [Postman API Documentation](https://documenter.getpostman.com/view/23308654/2s93mAVL88)
- [Database Design](https://drive.google.com/file/d/1N3YZ22s2cJnA1sSa5P5a-1ECzC70ztQu/view?usp=sharing)
- [Live Site](https://tutortrek.online/)

---

## Contributing

Contributions, bug reports, and feature suggestions are welcome! Please read [CONTRIBUTING.md](./CONTRIBUTING.md) before opening an issue or pull request.

## License

This project is licensed under the MIT License — see the [LICENSE](./LICENSE) file for details.

## Contact

- **Abin T H** — [LinkedIn](https://www.linkedin.com/in/abin-th-170676245/) | `abinth250@gmail.com` | `support@tutortrek.online`
