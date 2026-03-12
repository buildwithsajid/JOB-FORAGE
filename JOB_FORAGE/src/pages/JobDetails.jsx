import { useParams, Link } from 'react-router-dom';
import { useJobContext } from '../context/JobContext';
import { FiArrowLeft, FiMapPin, FiBriefcase, FiDollarSign, FiClock, FiHeart, FiShare2 } from 'react-icons/fi';
import { useState } from 'react';
import ApplyForm from '../components/ApplyForm';

export default function JobDetails() {
  const { id } = useParams();
  const { jobs, savedJobs, toggleSaveJob } = useJobContext();
  const [showApplyModal, setShowApplyModal] = useState(false);

  const job = jobs.find(j => j.id === id);
  const isSaved = job ? savedJobs.includes(job.id) : false;

  if (!job) {
    return (
      <div className="text-center mt-20">
        <h2 className="text-2xl font-bold dark:text-white mb-4">Job not found</h2>
        <Link to="/" className="text-primary hover:underline">Return to Home</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto pb-12">
      <Link to="/" className="inline-flex items-center text-slate-500 hover:text-primary transition-colors mb-6 font-medium">
        <FiArrowLeft className="w-5 h-5 mr-2 shrink-0" /> Back to Jobs
      </Link>

      <div className="glass-card p-6 md:p-10 mb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <div className="flex items-center space-x-6">
            <img src={job.logoUrl} alt={job.company} className="w-20 h-20 rounded-xl object-cover bg-white p-2 shadow-sm border border-slate-100 dark:border-slate-800" />
            <div>
              <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 dark:text-white mb-2">{job.title}</h1>
              <p className="text-lg text-slate-600 dark:text-slate-300 font-medium">{job.company}</p>
            </div>
          </div>
          
          <div className="flex space-x-3 w-full md:w-auto">
            <button 
              onClick={() => toggleSaveJob(job.id)}
              className={`flex-1 md:flex-none px-4 py-3 rounded-xl flex items-center justify-center transition-colors border ${isSaved ? 'bg-red-50 text-red-500 border-red-200 dark:bg-red-500/10 dark:border-red-500/20' : 'bg-transparent text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
            >
              <FiHeart className={`w-5 h-5 mr-2 shrink-0 ${isSaved ? 'fill-current' : ''}`} />
              {isSaved ? 'Saved' : 'Save'}
            </button>
            <button 
              onClick={() => setShowApplyModal(true)}
              className="flex-1 md:flex-none px-8 py-3 rounded-xl bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-semibold shadow-lg shadow-blue-500/30 transition-all active:scale-95"
            >
              Apply Now
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="p-4 rounded-xl bg-slate-50/50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-700/50">
            <FiMapPin className="text-slate-400 mb-3 w-6 h-6 shrink-0" />
            <p className="text-sm text-slate-500 dark:text-slate-400">Location</p>
            <p className="font-semibold text-slate-800 dark:text-slate-200">{job.location}</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50/50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-700/50">
            <FiBriefcase className="text-slate-400 mb-3 w-6 h-6 shrink-0" />
            <p className="text-sm text-slate-500 dark:text-slate-400">Experience</p>
            <p className="font-semibold text-slate-800 dark:text-slate-200">{job.experience}</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50/50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-700/50">
            <FiDollarSign className="text-slate-400 mb-3 w-6 h-6 shrink-0" />
            <p className="text-sm text-slate-500 dark:text-slate-400">Salary</p>
            <p className="font-semibold text-slate-800 dark:text-slate-200">₹{(job.salary / 100000).toFixed(1)}L - ₹{((job.salary * 1.3) / 100000).toFixed(1)}L</p>
          </div>
          <div className="p-4 rounded-xl bg-slate-50/50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-700/50">
            <FiClock className="text-slate-400 mb-3 w-6 h-6 shrink-0" />
            <p className="text-sm text-slate-500 dark:text-slate-400">Posted</p>
            <p className="font-semibold text-slate-800 dark:text-slate-200">{job.postedAt}</p>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2">Skills Required</h3>
          <div className="flex flex-wrap gap-2 mb-8">
            {job.skills.map(skill => (
              <span key={skill} className="px-4 py-2 bg-blue-50 text-primary dark:bg-slate-800 dark:text-blue-300 font-medium rounded-lg">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold mb-4 dark:text-white border-b border-slate-200 dark:border-slate-700 pb-2">Job Description</h3>
          <div className="text-slate-600 dark:text-slate-300 leading-relaxed space-y-4">
            <p>{job.description}</p>
            <p>At {job.company}, we value innovation, collaboration, and continuous learning. As a key member of our {job.role} team, you will have the opportunity to work on challenging projects that make a real impact.</p>
            
            <h4 className="font-semibold mt-4 text-slate-800 dark:text-slate-200">Key Responsibilities:</h4>
            <ul className="list-disc pl-5 space-y-2">
              <li>Design, develop, and maintain high-quality software solutions.</li>
              <li>Collaborate with cross-functional teams to define and implement new features.</li>
              <li>Participate in code reviews and ensure adherence to best practices.</li>
              <li>Troubleshoot, debug, and optimize application performance.</li>
            </ul>

            <h4 className="font-semibold mt-4 text-slate-800 dark:text-slate-200">Requirements:</h4>
            <ul className="list-disc pl-5 space-y-2">
              <li>Proven experience ({job.experience}) in {job.role} development.</li>
              <li>Strong proficiency in {job.skills[0]} and related technologies.</li>
              <li>Excellent problem-solving and communication skills.</li>
              <li>Ability to work independently as well as in a collaborative team environment.</li>
            </ul>
          </div>
        </div>
      </div>

      {showApplyModal && (
        <ApplyForm job={job} onClose={() => setShowApplyModal(false)} />
      )}
    </div>
  );
}
