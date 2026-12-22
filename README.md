# ClientDash

A modern, responsive client and project management dashboard built with React, TypeScript, Firebase, and Tailwind CSS. Track active projects, monitor client revenue, visualize budgets with interactive charts, and manage project records in real time.

<div align="center">
  <img src="https://img.shields.io/badge/-React_19-black?style=for-the-badge&logo=react&logoColor=white&color=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/-TypeScript-black?style=for-the-badge&logo=typescript&logoColor=white&color=3178C6" alt="TypeScript" />
  <img src="https://img.shields.io/badge/-Firebase-black?style=for-the-badge&logo=firebase&logoColor=white&color=FFCA28" alt="Firebase" />
  <img src="https://img.shields.io/badge/-Tailwind_CSS-black?style=for-the-badge&logo=tailwindcss&logoColor=white&color=06B6D4" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/-Vite-black?style=for-the-badge&logo=vite&logoColor=white&color=646CFF" alt="Vite" />
</div>

---

## Features

- **Authentication & Route Protection:** Email/password sign-in & sign-up plus Google OAuth via Firebase Auth, with form validation (`react-hook-form` + `zod`) and protected routes (`AuthGuard`).
- **Real-Time Firestore Sync:** Live project updates using Firestore `onSnapshot` ordered by creation date.
- **KPI Summary Cards:** Instant overview of Total Projects, Combined Revenue, Unique Clients, and Average Project Budget.
- **Interactive Data Visualizations:**
  - **Budget by Project:** Bar chart comparing budgets across active projects (`BudgetBarChart`).
  - **Revenue by Client:** Pie chart breaking down revenue share per client (`ClientsPieChart`).
- **Full Project CRUD:** Add new projects, edit existing projects in a modal (`EditProjectModal`), and delete records with a confirmation dialog.
- **Toast Notifications:** Instant feedback for auth actions and Firestore operations via `react-toastify`.
- **Responsive UI:** Mobile-friendly navigation drawer, adaptive grids, and accessible components built with shadcn/ui and Radix UI.

## Tech Stack

- **Frontend:** React 19, TypeScript, React Router DOM
- **Styling & UI:** Tailwind CSS v4, shadcn/ui, Radix UI, Lucide React
- **Charts:** Recharts
- **Forms & Validation:** React Hook Form, Zod
- **Backend & Security:** Firebase Authentication, Cloud Firestore, & Firestore Security Rules (`firestore.rules`)
- **Build Tool:** Vite

## Project Structure

```text
src/
├── components/
│   ├── charts/
│   │   └── ChartToolTip.tsx    # Custom Recharts tooltip
│   ├── ui/                     # shadcn/ui primitives (alert-dialog, button, card, dialog, input, label)
│   ├── AuthGuard.tsx           # Protected route wrapper
│   ├── BudgetBarChart.tsx      # Bar chart for project budgets
│   ├── ClientsPieChart.tsx     # Pie chart for client revenue share
│   └── EditProjectModal.tsx    # Modal for editing existing projects
├── context/
│   └── AuthContext.tsx         # Firebase auth state provider & useAuth hook
├── pages/
│   ├── Auth.tsx                # Sign In / Sign Up & Google OAuth page
│   └── Dasboard.tsx            # Main dashboard view
├── App.tsx                     # Application routes
├── firebase.ts                 # Firebase app, Auth, and Firestore initialization (via env vars)
├── index.css                   # Tailwind CSS & theme tokens
└── main.tsx                    # App entry point
```

Root configuration files:
- `firestore.rules` — Cloud Firestore security rules (auth-gated access, schema validation, immutable audit fields, default-deny)
- `firebase.json` — Firebase CLI configuration pointing to `firestore.rules`

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/sanukumar-in/client-dash.git
cd client-dash
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root (or set these in **Vercel → Settings → Environment Variables**):

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Make sure Firebase Authentication (Email/Password and Google provider) and Cloud Firestore are enabled in your Firebase Console.

### 4. Deploy Firestore Security Rules

```bash
firebase deploy --only firestore:rules
```

### 5. Run in Development Mode

```bash
npm run dev
```

### 6. Build for Production

```bash
npm run build
```

## Available Scripts

| Script | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Type-check with `tsc -b` and build for production |
| `npm run lint` | Run ESLint across the project |
| `npm run preview` | Preview the production build locally |
