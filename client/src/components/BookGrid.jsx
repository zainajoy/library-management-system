
import { useEffect, useState } from 'react';
import BookCard from './BookCard';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function BookGrid({ search, genreId, sortBy }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({
    total: 0,
    totalPages: 0,
    limit: 10,
  });
  const [retry, setRetry] = useState(0);

  // Reset to the first page when filters change
  useEffect(() => {
    setPage(1);
  }, [search, genreId]);

  // Fetch books from the backend
  useEffect(() => {
    const controller = new AbortController();

    async function fetchBooks() {
      setLoading(true);
      setError('');

      try {
        const params = new URLSearchParams({
          page: String(page),
          limit: '10',
        });

        if (search?.trim()) {
          params.set('search', search.trim());
        }

        if (genreId) {
          params.set('genreId', genreId);
        }

        const response = await fetch(
          `${API_URL}/books?${params.toString()}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(
            `Failed to load books. Server responded with ${response.status}.`
          );
        }

        const result = await response.json();

        setBooks(Array.isArray(result.data) ? result.data : []);
        setPagination(
          result.pagination || {
            total: 0,
            totalPages: 0,
            limit: 10,
          }
        );
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Something went wrong while loading books.');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchBooks();

    return () => controller.abort();
  }, [search, genreId, page, retry]);

  // Sort the books on the current page
  const sortedBooks = [...books].sort((a, b) => {
    if (sortBy === 'title') {
      return a.title.localeCompare(b.title);
    }

    if (sortBy === 'author') {
      return a.author.localeCompare(b.author);
    }

    return 0;
  });

  if (loading) {
    return (
      <section className="book-grid-section">
        <div className="book-grid">
          {Array.from({ length: 6 }).map((_, index) => (
            <div className="book-skeleton" key={index}>
              <div className="skeleton-line skeleton-title"></div>
              <div className="skeleton-line"></div>
              <div className="skeleton-line short"></div>
            </div>
          ))}
        </div>
        <p className="loading-message">Loading books...</p>
      </section>
    );
  }

  if (error) {
    return (
      <div className="state-message error-message">
        <h3>Unable to load books</h3>
        <p>{error}</p>
        <button
          type="button"
          onClick={() => setRetry((current) => current + 1)}
        >
          Try again
        </button>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="state-message empty-message">
        <h3>No books found</h3>
        <p>
          We couldn't find any books matching your search.
          Try another title, author, or genre.
        </p>
      </div>
    );
  }

  return (
    <section className="book-grid-section">
      <div className="results-info">
        <p>
          Showing {books.length} of {pagination.total} books
        </p>
      </div>

      <div className="book-grid">
        {sortedBooks.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>

      {pagination.totalPages > 1 && (
        <div className="pagination">
          <button
            type="button"
            disabled={page <= 1}
            onClick={() => setPage((current) => current - 1)}
          >
            Previous
          </button>

          <span>
            Page {page} of {pagination.totalPages}
          </span>

          <button
            type="button"
            disabled={page >= pagination.totalPages}
            onClick={() => setPage((current) => current + 1)}
          >
            Next
          </button>
        </div>
      )}
    </section>
  );
}

export default BookGrid;
