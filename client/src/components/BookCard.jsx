
import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function BookCard({ book }) {
  const { readingList, addBook, removeBook } = useReadingList();

  const isSaved = readingList.some((item) => item.id === book.id);

  function handleReadingList() {
    if (isSaved) {
      removeBook(book.id);
    } else {
      addBook(book);
    }
  }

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
          <span>
            {book.totalCopies} {book.totalCopies === 1 ? 'copy' : 'copies'}
          </span>
        </div>

        <Link to={`/books/${book.id}`} className="details-link">
          View Details →
        </Link>

        <button
          type="button"
          className="reading-list-button"
          onClick={handleReadingList}
        >
          {isSaved ? '✓ Remove from Reading List' : '+ Add to Reading List'}
        </button>
      </div>
    </article>
  );
}

export default BookCard;
