import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useJobContext } from './context/JobContext';
import { useEffect } from 'react';
import { FiSun, FiMoon, FiHeart } from 'react-icons/fi';
import Home from './pages/Home';
import SavedJobs from './pages/SavedJobs';
import JobDetails from './pages/JobDetails';

function Layout({ children }) {
  const { theme, toggleTheme, savedJobs } = useJobContext();

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Handle transparent background routing fix if necessary
  return (
    <div className="min-h-screen bg-transparent w-full transition-colors duration-300">
      <nav className="sticky top-0 z-40 glass-card mx-4 mt-4 px-6 md:px-12 py-4 flex justify-between items-center bg-white/60 dark:bg-slate-900/60 rounded-2xl shadow-sm backdrop-blur-lg">
        <Link to="/" className="text-2xl font-black tracking-tight flex items-center">
          <span className="text-slate-800 dark:text-white mr-1">Job</span>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-500">Forage</span>
        </Link>
        <div className="flex items-center space-x-6">
          <Link to="/saved" className="relative text-slate-600 dark:text-slate-300 hover:text-primary transition-colors flex items-center font-medium text-sm">
            <FiHeart className="w-5 h-5 mr-1.5 shrink-0" />
            <span className="hidden sm:inline">Saved</span>
            {savedJobs.length > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center border-2 border-white dark:border-slate-900">
                {savedJobs.length}
              </span>
            )}
          </Link>
          <div className="w-px h-6 bg-slate-200 dark:bg-slate-700"></div>
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <FiSun className="w-5 h-5 shrink-0" /> : <FiMoon className="w-5 h-5 shrink-0" />}
          </button>
        </div>
      </nav>
      <main className="container mx-auto px-4 py-8 relative">
        {/* Decorative background elements */}
        <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary/20 rounded-full blur-3xl -z-10 dark:bg-primary/10"></div>
        <div className="absolute top-[20%] right-[-5%] w-64 h-64 bg-purple-500/20 rounded-full blur-3xl -z-10 dark:bg-purple-500/10"></div>
        
        {children}
      </main>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/saved" element={<SavedJobs />} />
          <Route path="/job/:id" element={<JobDetails />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
