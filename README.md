# Keyword Rank Workbench

React + Vite + TypeScript app for parsing keyword API responses, grouping by rank and path, filtering, and copying fast exports for Google Sheets.

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

Open the local Vite URL printed by the dev server.

## Firebase

Firebase Auth is configured in `src/lib/firebase.ts` and reads `VITE_FIREBASE_*` environment variables. The provided `.env.example` contains the Firebase web config from the project brief.

In Firebase Console:

- Enable Google sign-in under Authentication providers.
- Add your local and hosted domains to the allowed domains list.
- Enable Firestore to store per-user path history.
- Deploy `firestore.rules` so users can only read/write their own history.

## Key Files

- `src/lib/parser.ts` parses and normalizes `payload.data.data`.
- `src/lib/clipboard.ts` formats comma, line-break, and TSV exports.
- `src/features/keywords/hooks/useKeywordWorkbench.ts` owns parsing, filters, grouping, and copy actions.
- `src/pages/DashboardPage.tsx` composes the dashboard.
