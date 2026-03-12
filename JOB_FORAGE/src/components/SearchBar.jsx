import { FiSearch } from 'react-icons/fi';
import { useJobContext } from '../context/JobContext';

export default function SearchBar() {
  const { searchTerm, setSearchTerm } = useJobContext();

  return (
    <div className="relative w-full max-w-2xl mx-auto mb-8">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <FiSearch className="h-5 w-5 text-slate-400 z-50" />
      </div>
      <input
        type="text"
        className="glass-input pl-11 py-3 text-lg w-full shadow-lg"
        placeholder="Search jobs by title, company, or skills..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
}
