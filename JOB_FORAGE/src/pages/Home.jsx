import { useMemo } from 'react';
import { useJobContext } from '../context/JobContext';
import { useDebounce } from '../hooks/useDebounce';
import JobCard from '../components/JobCard';
import Filters from '../components/Filters';
import SearchBar from '../components/SearchBar';

export default function Home() {
  const { jobs, filters, searchTerm } = useJobContext();
  
  // Debounced search: setTimeout prevents excessive filters on type
  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  // Advanced filtering: useMemo deps track all filters for optimal re-renders
  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      // Role match
      if (filters.roles.length > 0 && !filters.roles.includes(job.role)) return false;
      
      // Location match
      if (filters.locations.length > 0 && !filters.locations.includes(job.location)) return false;
      
      // Experience match
      if (filters.experience.length > 0 && !filters.experience.includes(job.experience)) return false;
      
      // Salary match
      if (job.salary < filters.minSalary) return false;
      
      // Search match
      if (debouncedSearchTerm) {
        const lowerSearch = debouncedSearchTerm.toLowerCase();
        const matchesTitle = job.title.toLowerCase().includes(lowerSearch);
        const matchesCompany = job.company.toLowerCase().includes(lowerSearch);
        const matchesSkills = job.skills.some(skill => skill.toLowerCase().includes(lowerSearch));
        if (!matchesTitle && !matchesCompany && !matchesSkills) return false;
      }
      
      return true;
    });
  }, [jobs, filters, debouncedSearchTerm]);

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Sidebar Filters */}
      <aside className="w-full md:w-1/4 lg:w-1/5 shrink-0">
        <Filters />
      </aside>

      {/* Main Content */}
      <div className="w-full md:w-3/4 lg:w-4/5">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-600 dark:from-blue-400 dark:to-purple-400">
            Find Your Next Dream Job
          </h1>
          <p className="text-slate-600 dark:text-slate-400">
            Discover roles that match your skills and aspirations.
          </p>
        </div>

        <SearchBar />

        <div className="mb-4 text-slate-600 dark:text-slate-400 font-medium">
          Showing {filteredJobs.length} {filteredJobs.length === 1 ? 'job' : 'jobs'}
        </div>

        {filteredJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredJobs.map(job => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        ) : (
          <div className="glass-card p-12 text-center mt-8">
            <h3 className="text-2xl font-bold text-slate-700 dark:text-slate-200 mb-2">No jobs found</h3>
            <p className="text-slate-500 dark:text-slate-400">
              Try adjusting your filters or search term to find what you're looking for.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
