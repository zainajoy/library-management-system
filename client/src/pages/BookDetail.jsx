import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchBook() {
      setLoading(true);
      setError('');

      try {
        const response = await fetch(`${API_URL}/books/${id}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          if (response.status === 404) {
            throw new Error('This book could not be found.');
          }
          throw new Error('Unable to load book details.');
        }

        const data = await response.json();
        setBook(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchBook();

    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <div className="state-message">
        <div className="detail-skeleton skeleton" />
        <p>Loading book details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="state-message error-state">
        <h2>Unable to display book</h2>
        <p>{error}</p>
        <Link to="/" className="primary-button">Back to catalog</Link>
      </div>
    );
  }

  return (
    <div className="detail-container">
      <Link to="/" className="back-link">← Back to catalog</Link>

      <section className="detail-card">
        <div className="detail-cover">
          <span>📖</span>
          <p>LIBRARYHUB</p>
        </div>

        <div className="detail-content">
          <span className="book-genre">
            {book.genre?.name || 'Uncategorized'}
          </span>

          <h1>{book.title}</h1>
          <p className="detail-author">Written by {book.author}</p>

          <div className="detail-divider" />

          <h3>About this book</h3>
          <p>
            Explore this title in our library collection. Visit the library
            or contact a librarian for more information about borrowing.
          </p>

          <div className="detail-facts">
            <div>
              <span>ISBN</span>
              <strong>{book.isbn}</strong>
            </div>

            <div>
              <span>Genre</span>
              <strong>{book.genre?.name || 'Not specified'}</strong>
            </div>

            <div>
              <span>Total copies</span>
              <strong>{book.totalCopies}</strong>
            </div>

            <div>
              <span>Published</span>
              <strong>
                {book.publishedAt
                  ? new Date(book.publishedAt).toLocaleDateString()
                  : 'Not specified'}
              </strong>
            </div>
          </div>

          <Link to="/" className="primary-button">Continue browsing</Link>
        </div>
      </section>
    </div>
  );
}

export default BookDetail;