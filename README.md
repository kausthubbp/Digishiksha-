# DigiShiksha

DigiShiksha is a digital library and learning platform for Karnataka government schools, supporting Classes 1 to 10 and DSERT / KSEAB curriculum resources.

## Features

- Student and teacher demo accounts
- Class, language, subject, and content-type filtering
- Study resources and chapter quizzes
- Teacher resource uploads
- Quiz score tracking
- Student doubt forum
- Community stakeholder survey
- Optional Supabase persistence

## Run Locally

### Prerequisites

- Node.js 18 or newer
- npm

### Start the app

```bash
npm install
npm run dev
```

The app runs at `http://localhost:3000`.

## Optional Supabase Setup

1. Copy `.env.example` to `.env`.
2. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
3. Create the resources, quiz_attempts, doubts, and community_surveys tables.
4. Create a public Storage bucket named `teacher-pdfs`.

Never commit `.env` or service-role credentials. Demo mode works without Supabase using browser local storage.

