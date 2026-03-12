import { useJobContext } from '../context/JobContext';
import JobCard from '../components/JobCard';
import { Link } from 'react-router-dom';
import { FiHeart } from 'react-icons/fi';

export default function SavedJobs() {
  const { jobs, savedJobs } = useJobContext();

  const savedJobsList = jobs.filter(job => savedJobs.includes(job.id));

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600 dark:from-blue-400 dark:to-purple-400">
          Saved Jobs
        </h1>
        <p className="text-slate-600 dark:text-slate-400">
          Review and manage your saved opportunities.
        </p>
      </div>

      {savedJobsList.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {savedJobsList.map(job => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <div className="glass-card p-12 text-center mt-8">
          <div className="bg-slate-100 dark:bg-slate-800 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <FiHeart className="w-12 h-12 shrink-0 text-slate-400 dark:text-slate-500" />
          </div>
          <h3 className="text-2xl font-bold text-slate-700 dark:text-slate-200 mb-2">No saved jobs yet</h3>
          <p className="text-slate-500 dark:text-slate-400 mb-8 max-w-md mx-auto">
            You haven't saved any jobs. Browse the listings and click the heart icon to save jobs you're interested in for later.
          </p>
          <Link 
            to="/" 
            className="px-6 py-3 rounded-xl bg-primary hover:bg-blue-600 text-white shadow-lg transition-all font-semibold inline-block"
          >
            Browse Jobs
          </Link>
        </div>
      )}
    </div>
  );
}
