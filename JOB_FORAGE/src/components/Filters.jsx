import { useJobContext } from '../context/JobContext';

const ROLES = ["Frontend", "Backend", "Fullstack", "Designer"];
const LOCATIONS = ["Mumbai", "Bangalore", "Remote", "Pune"];
const EXPERIENCES = ["0-2 yrs", "3-5 yrs", "5+ yrs"];

export default function Filters() {
  const { filters, dispatchFilters } = useJobContext();

  return (
    <div className="glass-card p-6 h-fit max-h-[calc(100vh-8rem)] overflow-y-auto sticky top-24 custom-scrollbar">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold dark:text-white">Filters</h2>
        <button 
          onClick={() => dispatchFilters({ type: 'RESET_FILTERS' })}
          className="text-sm text-primary hover:underline"
        >
          Clear All
        </button>
      </div>

      <div className="space-y-6">
        {/* Roles Filter */}
        <div>
          <h3 className="font-semibold mb-3 dark:text-slate-200">Role</h3>
          <div className="space-y-2">
            {ROLES.map(role => (
              <label key={role} className="flex items-center space-x-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={filters.roles.includes(role)}
                  onChange={() => dispatchFilters({ type: 'TOGGLE_ROLE', payload: role })}
                  className="rounded border-slate-300 text-primary focus:ring-primary/20 dark:border-slate-600 dark:bg-slate-700"
                />
                <span className="text-slate-700 dark:text-slate-300 text-sm">{role}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Location Filter */}
        <div>
          <h3 className="font-semibold mb-3 dark:text-slate-200">Location</h3>
          <div className="space-y-2">
            {LOCATIONS.map(location => (
              <label key={location} className="flex items-center space-x-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={filters.locations.includes(location)}
                  onChange={() => dispatchFilters({ type: 'TOGGLE_LOCATION', payload: location })}
                  className="rounded border-slate-300 text-primary focus:ring-primary/20 dark:border-slate-600 dark:bg-slate-700"
                />
                <span className="text-slate-700 dark:text-slate-300 text-sm">{location}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Experience Filter */}
        <div>
          <h3 className="font-semibold mb-3 dark:text-slate-200">Experience</h3>
          <div className="space-y-2">
            {EXPERIENCES.map(exp => (
              <label key={exp} className="flex items-center space-x-2 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={filters.experience.includes(exp)}
                  onChange={() => dispatchFilters({ type: 'TOGGLE_EXPERIENCE', payload: exp })}
                  className="rounded border-slate-300 text-primary focus:ring-primary/20 dark:border-slate-600 dark:bg-slate-700"
                />
                <span className="text-slate-700 dark:text-slate-300 text-sm">{exp}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Salary Filter */}
        <div>
          <h3 className="font-semibold mb-3 dark:text-slate-200">
            Min Salary: ₹{(filters.minSalary / 100000).toFixed(1)}L
          </h3>
          <input 
            type="range" 
            min="300000" 
            max="2000000" 
            step="100000"
            value={filters.minSalary}
            onChange={(e) => dispatchFilters({ type: 'SET_SALARY', payload: Number(e.target.value) })}
            className="w-full accent-primary"
          />
          <div className="flex justify-between text-xs text-slate-500 mt-1">
            <span>₹3L</span>
            <span>₹20L+</span>
          </div>
        </div>
      </div>
    </div>
  );
}
