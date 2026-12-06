# AP CONSTABLE 2027 – Online Mock Test Series

**Tagline:** *Your Preparation. Your Practice. Your Selection.*  
**Developed by:** B Phaneendra Satya

A full-stack competitive examination platform dedicated to Andhra Pradesh Police Constable (AP SLPRB) Preliminary Written Examination 2027 preparation.

## Architecture & Tech Stack
- **Frontend:** React 18, Vite, Tailwind CSS v4, Recharts, Lucide React, jsPDF
- **Backend:** Node.js, Express, JWT Authentication (`scrypt` password hashing), Multer + XLSX + CSV-Parse
- **Database:** Built-in `node:sqlite` (`server/data/ap_constable_2027.db`) out of the box, with full PostgreSQL/Supabase migration schema in `supabase/schema.sql`

## Running Locally
1. Install dependencies (if not already installed):
   ```bash
   npm --prefix server install
   npm --prefix client install
   ```
2. Build the client and start the production server (single port `http://localhost:3001`):
   ```bash
   npm run build
   npm start
   ```
   Or run in development mode (two terminals):
   ```bash
   npm run dev:server
   npm run dev:client
   ```

## Demo Account
- **Student:** `student@apconstable2027.in` / `Constable@2027`
- **Admin Access:** Disabled in production by default for public deployments. To enable private admin access on your own deployment, set `ALLOW_ADMIN_LOGIN=true`, `ADMIN_EMAIL`, and a private `ADMIN_PASSWORD` in your server environment variables.

## Key Features Implemented
- **50 Full-Length Mock Tests** (Mock Test 01–50, 200 Qs / 200 Marks / 180 Min, configurable in Admin)
- **14 Subject-Wise Tests** + **Daily 100 Questions Challenge** (25 Maths + 25 Reasoning + 50 GK) + **Practice Tests**
- **Real CBT Exam Engine**: Countdown timer, 5-colour palette (Grey, Red, Green, Purple, Purple+Green), auto-save, refresh resumption, offline warning, confirmation modal, zero answers leaked during exam
- **Weakness Detector & Analytics**: Automatic identification of weak (<65%) and strong subjects, Recharts trend graphs, Rank calculation, downloadable Result PDF
- **Detailed Solutions**: Explanations, why other options are incorrect, Maths tricks, GK facts, filters, bookmarks, personal notes, and mistake re-attempt quizzes
- **Daily Current Affairs** (9 categories, dated & sourced, plus interactive quizzes) & **Previous Papers** (Practice Mode vs Exam Mode)
- **Admin Panel**: Configurable 2027 AP SLPRB exam pattern, manual & CSV/Excel question upload, test scheduler, student analytics, and Current Affairs CMS
- **Bilingual UI (English & Telugu)** + **Dark Mode** + **Exam Countdown to 31 Jan 2027**
