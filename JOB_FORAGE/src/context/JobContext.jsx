import { createContext, useContext, useReducer, useState, useMemo } from 'react';
import { mockJobs } from '../data/mockJobs';
import { useLocalStorage } from '../hooks/useLocalStorage';

const JobContext = createContext();

const initialFilterState = {
  roles: [],
  locations: [],
  minSalary: 300000,
  maxSalary: 2000000,
  experience: []
};

function filterReducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_ROLE':
      return {
        ...state,
        roles: state.roles.includes(action.payload)
          ? state.roles.filter(r => r !== action.payload)
          : [...state.roles, action.payload]
      };
    case 'TOGGLE_LOCATION':
      return {
        ...state,
        locations: state.locations.includes(action.payload)
          ? state.locations.filter(l => l !== action.payload)
          : [...state.locations, action.payload]
      };
    case 'TOGGLE_EXPERIENCE':
      return {
        ...state,
        experience: state.experience.includes(action.payload)
          ? state.experience.filter(e => e !== action.payload)
          : [...state.experience, action.payload]
      };
    case 'SET_SALARY':
      return {
        ...state,
        minSalary: action.payload
      };
    case 'RESET_FILTERS':
      return initialFilterState;
    default:
      return state;
  }
}

export function JobProvider({ children }) {
  const [jobs] = useState(mockJobs);
  const [filters, dispatchFilters] = useReducer(filterReducer, initialFilterState);
  const [searchTerm, setSearchTerm] = useState('');
  const [savedJobs, setSavedJobs] = useLocalStorage('job-forage-saved', []);
  const [theme, setTheme] = useLocalStorage('job-forage-theme', 'light');

  const toggleSaveJob = (jobId) => {
    setSavedJobs(prev => 
      prev.includes(jobId) 
        ? prev.filter(id => id !== jobId)
        : [...prev, jobId]
    );
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // // Context: Global saved state syncs across routes
  const value = {
    jobs,
    filters,
    dispatchFilters,
    searchTerm,
    setSearchTerm,
    savedJobs,
    toggleSaveJob,
    theme,
    toggleTheme
  };

  return <JobContext.Provider value={value}>{children}</JobContext.Provider>;
}

export const useJobContext = () => useContext(JobContext);
