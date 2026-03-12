# JobForage - React Job Board Application

A production-ready, highly responsive Job Board Application designed to simulate real-world frontend job searching with advanced filtering, debounced search, and mock API application flows. 

## 🚀 Features

- **Dynamic Job Listings**: Browse over 50 procedurally generated job listings across various tech roles and locations.
- **Advanced Real-Time Filtering**: Multi-select filtering architecture caching complex intersections (Role, Location, Salary, Experience) instantly via React's `useMemo`.
- **Debounced Smart Search**: Custom `useDebounce` hook implemented to pause heavy search-filtering until typing has finished, mimicking production-scale optimization.
- **Data Persistence**: Save favorite jobs securely using a custom `useLocalStorage` hook that persists data across sessions and reloads.
- **Simulated Apply Flow**: Complete modal application form with fields validated by `react-hook-form` simulating an API submission and success toast.
- **Glassmorphism UI Framework**: Modern, iOS-style frosted glass UI built entirely using Tailwind CSS utilities, including responsive custom scrollbars.
- **Theme Toggling**: Seamless transition between fully designed Light and Dark modes.

## 🛠️ Technology Stack

- **Framework:** React 18+ (Vite)
- **Routing:** React Router v6
- **Styling:** Tailwind CSS v3
- **Global State Management:** Context API (`useReducer` & `useState`)
- **Forms & Validation:** React Hook Form
- **Icons:** React Icons (Feather Icons)
- **Deployment Build:** Vite optimized production rollout

## 📂 Project Structure

- `src/context/JobContext.jsx`: The global state manager driving filters, saved jobs, and theme context.
- `src/components/`: Modular, decoupled functional components (`JobCard`, `Filters`, `ApplyForm`, `SearchBar`).
- `src/pages/`: Top-level navigational route wrappers (`Home`, `JobDetails`, `SavedJobs`).
- `src/data/mockJobs.js`: Simulated backend datastore.
- `src/hooks/`: Reusable custom logic (`useDebounce`, `useLocalStorage`).
- `tailwind.config.js` & `index.css`: Design token overrides defining glassmorphism CSS layers.

## 🏃‍♂️ Running Locally

1. **Clone the repository:**
   \`\`\`bash
   git clone <your-repo-url>
   \`\`\`
2. **Navigate into the application folder:**
   \`\`\`bash
   cd JOB_FORAGE
   \`\`\`
3. **Install dependencies:**
   \`\`\`bash
   npm install
   \`\`\`
4. **Start the development server:**
   \`\`\`bash
   npm run dev
   \`\`\`
   The application should now be running on `http://localhost:5173/`.

## 📈 Future Scope / Production Scaling

To transition this application from a simulated frontend to a live product:
1. **Backend & DB**: Migrate `mockJobs.js` to an Express/Node.js backend querying PostgreSQL/MongoDB.
2. **Real-time Feeds**: Implementing Websockets to ping the browser when immediate jobs are posted.
3. **Authentication**: Integrating OAuth (Google/LinkedIn) using Supabase or Firebase to lock saved jobs to user accounts securely.
4. **Performance**: Migrating React Router pagination to Server-Side endpoints to ensure we only request 20 jobs at a time instead of dumping the entire DB to the client.

---
*Developed as a demonstration of expert-level React architectural patterns and modern UI capabilities.*
