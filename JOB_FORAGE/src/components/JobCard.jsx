import { FiMapPin, FiBriefcase, FiDollarSign, FiHeart, FiClock } from 'react-icons/fi';
import { useJobContext } from '../context/JobContext';
import { Link } from 'react-router-dom';

export default function JobCard({ job }) {
  const { savedJobs, toggleSaveJob } = useJobContext();
  const isSaved = savedJobs.includes(job.id);

  return (
    <div className="glass-card hover:-translate-y-1 hover:shadow-xl transition-all duration-300 p-6 flex flex-col h-full group">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center space-x-4">
          <img src={job.logoUrl} alt={`${job.company} logo`} className="w-12 h-12 rounded-lg object-cover bg-white p-1" />
          <div>
            <h3 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-800 to-slate-600 dark:from-white dark:to-slate-300 group-hover:from-primary group-hover:to-purple-500 transition-all">
              {job.title}
            </h3>
            <p className="text-slate-500 dark:text-slate-400 font-medium">{job.company}</p>
          </div>
        </div>
        <button 
          onClick={() => toggleSaveJob(job.id)}
          className={`p-2 rounded-full transition-colors ${isSaved ? 'text-red-500 bg-red-50 dark:bg-red-500/10' : 'text-slate-400 hover:text-red-500 bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700'}`}
          aria-label={isSaved ? "Unsave job" : "Save job"}
        >
          <FiHeart className={`w-5 h-5 shrink-0 ${isSaved ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="space-y-2 mb-6 flex-grow">
        <div className="flex items-center text-slate-600 dark:text-slate-300">
          <FiMapPin className="w-4 h-4 mr-2 shrink-0" />
          <span>{job.location}</span>
        </div>
        <div className="flex items-center text-slate-600 dark:text-slate-300">
          <FiBriefcase className="w-4 h-4 mr-2 shrink-0" />
          <span>{job.role} • {job.experience}</span>
        </div>
        <div className="flex items-center text-green-600 dark:text-green-400 font-medium">
          <FiDollarSign className="w-4 h-4 mr-2 shrink-0" />
          <span>₹{(job.salary / 100000).toFixed(1)}L - ₹{((job.salary * 1.3) / 100000).toFixed(1)}L</span>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {job.skills.map(skill => (
          <span key={skill} className="px-3 py-1 bg-primary/10 text-primary dark:bg-primary/20 dark:text-blue-300 text-xs font-semibold rounded-full">
            {skill}
          </span>
        ))}
      </div>

      <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-200 dark:border-slate-700">
        <div className="flex items-center text-xs text-slate-400 dark:text-slate-500">
          <FiClock className="w-3.5 h-3.5 mr-1.5 shrink-0" />
          <span>{job.postedAt}</span>
        </div>
        <Link 
          to={`/job/${job.id}`}
          className="glass-button text-sm font-semibold text-primary hover:text-white hover:bg-primary dark:text-white dark:bg-primary/80 dark:hover:bg-primary transition-colors"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}
