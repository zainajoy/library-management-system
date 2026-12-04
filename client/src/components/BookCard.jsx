import { Link } from 'react-router-dom';

function BookCard({ book }) {
  return (
    <article className="book-card">
      <div className="book-cover">
        <span className="cover-icon">📖</span>
        <span className="cover-label">LIBRARYHUB</span>
      </div>

      <div className="book-info">
        <span className="book-genre">
          {book.genre?.name || 'Uncategorized'}
        </span>

        <h3>{book.title}</h3>
        <p className="book-author">By {book.author}</p>

        <div className="book-meta">
          <span>ISBN: {book.isbn}</span>
          <span>{book.totalCopies} {book.totalCopies === 1 ? 'copy' : 'copies'}</span>
        </div>

        <Link to={`/books/${book.id}`} className="details-link">
          View Details →
        </Link>
      </div>
    </article>
  );
}

export default BookCard;