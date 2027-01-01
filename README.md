# Duka Poa — POS & Retail Web App

A point-of-sale and shop management web app for small retailers in Tanzania, with a Swahili-first interface. Shop owners and cashiers can sell at the counter, manage stock, track customer debts (*madeni*) and see how the business is doing.

**Live demo:** [duka-poa-face.vercel.app](https://duka-poa-face.vercel.app)
**Backend API:** [duka-poa](https://github.com/Richazzer/duka-poa) (Django REST Framework)

## Features

- **Point of sale:** product grid, cart, payment method selection (cash, mobile money, bank transfer, customer credit) and a printable receipt.
- **Products & stock:** add, edit and track stock levels.
- **Customers & debts:** record who owes money, how much and when it is due.
- **Dashboard:** an overview of the shop's sales and figures from the API.
- **Owner PIN:** discounts, customer credit sales and stock changes ask for the owner's PIN, which the server checks.
- **Accounts:** email and password sign-up, Google sign-in, email one-time code verification and business onboarding.
- **Swahili and English:** interface text in both languages.
- **Local storage:** an IndexedDB layer (Dexie) for keeping shop data on the device.

In progress: camera barcode scanning, invoice scanning and the AI shop manager screens are laid out in the UI but not connected yet.

## Tech stack

| Area | Tools |
| --- | --- |
| UI | React 19, Vite, Tailwind CSS, Framer Motion, Lucide icons |
| State & routing | Zustand, React Router |
| Data | Axios (JWT on every request), Dexie (IndexedDB) |
| Linting | Oxlint |
| Hosting | Vercel |

## Project structure

```
src/
  pages/        screens (POS, products, customers, settings, ...)
  features/     POS, scanning and AI manager modules
  components/   shared UI, charts, layout and modals
  services/     API calls (auth, owner PIN)
  store/        Zustand stores (auth, business, language, theme, ...)
  db/           Dexie database and repositories
```

## Run locally

Needs Node.js 20.19 or newer, and the [backend](https://github.com/Richazzer/duka-poa) running locally or deployed.

```bash
git clone https://github.com/Richazzer/duka-poa-face.git
cd duka-poa-face
npm install
npm run dev
```

Then open the address Vite prints (usually `http://localhost:5173`).

### Environment variables

Set these in a `.env` file in the project root (or in Vercel's project settings):

| Variable | What it is for |
| --- | --- |
| `VITE_API_URL` | Base URL of the Duka Poa API, for example `http://127.0.0.1:8000` |
| `VITE_GOOGLE_CLIENT_ID` | Google OAuth client ID for Google sign-in |

### Other scripts

```bash
npm run build     # production build
npm run preview   # serve the production build
npm run lint      # Oxlint
```

## Status

Active project. The core shop flows work against the live API; scanning and the AI manager are the next features.

## Author

**Raphael Joseph (Rizz)** — AI engineer and Business Information Technology student, University of Dar es Salaam. GitHub: [@Richazzer](https://github.com/Richazzer)
