import { useState, useEffect } from 'react';
import { useDebounce } from '../utils/useDebounce';
import useSalesStore from '../store/salesStore';

const SearchBar = () => {
  const [localSearch, setLocalSearch] = useState('');
  const search = useSalesStore((state) => state.search);
  const setSearch = useSalesStore((state) => state.setSearch);
  const fetchSales = useSalesStore((state) => state.fetchSales);
  const debouncedSearch = useDebounce(localSearch, 300);

  useEffect(() => {
    setLocalSearch(search);
  }, [search]);

  useEffect(() => {
    setSearch(debouncedSearch);
  }, [debouncedSearch, setSearch]);

  useEffect(() => {
    fetchSales();
  }, [debouncedSearch, fetchSales]);

  return (
    <div className="w-full mb-6">
      <div className="relative">
        <input
          type="text"
          placeholder="Search by customer name or phone..."
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
          className="w-full px-4 py-3 pl-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <svg
          className="absolute left-3 top-3.5 h-5 w-5 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      </div>
    </div>
  );
};

export default SearchBar;


