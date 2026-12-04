import { useEffect, useState } from 'react';

function SearchBar({ onSearch }) {
  const [input, setInput] = useState('');

  useEffect(() => {
    const timeout = setTimeout(() => {
      onSearch(input.trim());
    }, 400);

    return () => clearTimeout(timeout);
  }, [input, onSearch]);

  return (
    <div className="search-wrapper">
      <span className="search-icon">⌕</span>
      <input
        type="search"
        value={input}
        onChange={(event) => setInput(event.target.value)}
        placeholder="Search by book title or author..."
        aria-label="Search books by title or author"
      />
      {input && (
        <button
          className="clear-search"
          onClick={() => setInput('')}
          aria-label="Clear search"
        >
          ×
        </button>
      )}
    </div>
  );
}

export default SearchBar;