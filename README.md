# Dawat Co

**Dawat Co** is a catering booking website for Bangladesh (built for the CaterPro brief).
Customers find a catering package, book it for an event and pay after the event. Caterers manage their packages and bookings, and an admin looks after the platform.

| | |
|---|---|
| Live website | https://dawat-client.vercel.app |
| Live API | `https://dawat-server.vercel.app/api/v1` ([health check](https://dawat-server.vercel.app/api/v1/health)) |
| API code | https://github.com/bappycode/dawat-server |

## Key features

**Visitors**
- Browse packages with search, category and price filters, sorting and pagination.
- See a package's photos, full menu, caterer and reviews.
- Home page with featured packages, categories, how booking works and recent reviews.
- About page, and a contact form.
- Dashboards with numbers and charts for customers, managers and admins.
- Notifications for bookings and payments, and an events page for managers.
- Ask **Dawat Assistant**, an AI helper that suggests real packages and answers booking and payment questions.

**Accounts**
- Email and password, or Google sign-in. You stay signed in after a refresh.
- Profile with an optional photo.

**Customers**
- Book a package and see the total before confirming.
- Follow the status, cancel while pending, pay by card on Stripe, see payment history, leave a review.
- Report a problem with a booking and read the admin's reply.

**Catering managers**
- Business profile.
- Create, edit, publish and delete packages with their menu and photos.
- Accept or reject bookings, move them forward, see payments and open each transaction.

**Admin**
- Add managers, promote customers, suspend or activate people.
- Open a customer or a manager to see their details, packages and bookings.
- Open, edit, hide or restore any package, and manage categories.
- Search and filter every booking, cancel a suspicious one, and answer reported issues.
- See every transaction and its details.

## Built with

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Better Auth, MongoDB Atlas, deployed on Vercel. The data comes from the [Express API](https://github.com/bappycode/dawat-server).

## npm packages

| Package | Used for |
|---|---|
| `next`, `react`, `react-dom` | The website |
| `better-auth`, `@better-auth/mongo-adapter` | Sign-up, sign-in, sessions and JWTs |
| `mongodb` | Database driver for Better Auth |
| `@tanstack/react-query` | Loading and updating dashboard data |
| `react-hook-form`, `@hookform/resolvers` | Forms |
| `zod` | Form validation |
| `radix-ui`, `shadcn` | Accessible dialogs and other UI parts |
| `class-variance-authority`, `cn` | Component styles |
| `lucide-react`, `react-icons` | Icons |
| `sonner`, `next-themes` | Toast messages |
| `tw-animate-css` | Small animations |

Development: `typescript`, `tailwindcss`, `@tailwindcss/turbopack`, `eslint`, `eslint-config-next`, `@types/node`, `@types/react`, `@types/react-dom`.

## How sign-in works

1. Better Auth runs inside this website and stores users in MongoDB. The session cookie lasts 7 days.
2. For API calls the browser asks Better Auth for a short-lived JWT (15 minutes), kept in memory only.
3. The API checks the JWT, then reads the user's role and status from the database.
4. Dashboard pages check the role on the server.

## To test the features
Open the live website and sign in with one of these accounts.

| Role | Email | Password |
|---|---|---|
| Admin | admin@gmail.com | Admin000 |
| Manager | manager@gmail.com | Manager000 |
| Customer | customer@gmail.com | Customer000 |

A good way to try the whole flow:
1. As the **customer**, open a package, send a booking request and watch the notification.
2. As the **manager**, accept it and move it through preparation, in progress and completed.
3. As the **customer** again, pay for the completed booking, then leave a review.
4. As the **admin**, look at the bookings, transactions and the numbers on the overview.

Payments use Stripe **test mode**, so no real money moves. On Stripe's page use card `4242 4242 4242 4242`, any future date and any CVC.

## Environment variables

| Name | What it is |
|---|---|
| `NEXT_PUBLIC_APP_URL`, `NEXT_PUBLIC_API_URL` | Website and API addresses |
| `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL` | Better Auth settings |
| `MONGODB_URI` | MongoDB connection string (same database as the API) |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google sign-in |
| `IMGBB_API_KEY` | Photo uploads (server only) |

Secrets live only in `.env.local` and in the host's settings. They are never committed.

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build and run |
| `npm run lint` | Lint |
