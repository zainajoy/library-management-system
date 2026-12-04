
import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function ReadingListPage() {
  const { readingList, removeBook, clearList } = useReadingList();

  return (
    <section className="reading-list-page">
      <div className="page-heading">
        <h1>My Reading List</h1>
        <p>{readingList.length} saved book(s)</p>
      </div>

      {readingList.length === 0 ? (
        <div className="state-message">
          <h2>Your reading list is empty</h2>
          <p>Browse the library and add books you'd like to read.</p>
          <Link to="/">Browse Books</Link>
        </div>
      ) : (
        <>
          <button type="button" onClick={clearList}>
            Clear Reading List
          </button>

          <div className="book-grid">
            {readingList.map((book) => (
              <article className="reading-list-card" key={book.id}>
                <h3>{book.title}</h3>
                <p>By {book.author}</p>
                {book.genre?.name && <p>Genre: {book.genre.name}</p>}

                <div className="reading-card-actions">
                  <Link to={`/books/${book.id}`}>View Details</Link>
                  <button
                    type="button"
                    onClick={() => removeBook(book.id)}
                  >
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default ReadingListPage;
