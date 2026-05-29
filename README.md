# InterviewAce – Technical Interview Preparation Platform

A modern, frontend-only React application for BTech students preparing for technical interviews.

## Tech Stack

- React 19 (functional components)
- React Router DOM
- Tailwind CSS v4
- React Icons
- Context API (Auth & Theme)
- localStorage for persistence

## Installation

```bash
cd interviewace
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Build for Production

```bash
npm run build
npm run preview
```

## Features

- Landing page with hero, features, testimonials
- User registration & login (localStorage)
- Dashboard with progress stats & charts
- 185+ interview Q&A across 6 categories
- Timed MCQ quizzes with results
- Favorites, Notes, Profile, Settings
- Dark/Light mode
- Fully responsive UI

## Regenerate Question Data

```bash
node scripts/generateQuestions.mjs
```

## Project Structure

```
src/
├── components/   # Reusable UI components
├── pages/        # Route pages
├── context/      # Theme & Auth providers
├── hooks/        # Custom hooks
├── data/         # Question banks
├── utils/        # Validation helpers
├── App.jsx
├── routes.jsx
└── main.jsx
```

Built for final-year BTech viva & interview demonstrations.
