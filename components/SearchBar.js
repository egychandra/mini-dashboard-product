import { useState, useEffect, useRef } from 'react';

export default function SearchBar({ onSearch, categories, onCategoryChange }) {
  const [q, setQ] = useState('');
  const timer = useRef(null);

  useEffect(() => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      onSearch(q);
    }, 400);

    return () => clearTimeout(timer.current);
  }, [q]);

  return (
    <div className="flex flex-col sm:flex-row gap-3 sm:items-center mb-6">
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search products..."
        className="flex-1 px-3 py-2 rounded border dark:bg-gray-700 dark:border-gray-600"
      />
      <select
        onChange={(e) => onCategoryChange(e.target.value)}
        className="px-3 py-2 rounded border dark:bg-gray-700 dark:border-gray-600"
        defaultValue=""
      >
        <option value="">All categories</option>
        {categories.map((c) => <option key={c} value={c}>{c}</option>)}
      </select>
    </div>
  );
}
