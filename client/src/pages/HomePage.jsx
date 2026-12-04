import { useEffect, useState } from 'react';
import BookGrid from '../components/BookGrid';
import SearchBar from '../components/SearchBar';
import GenreFilter from '../components/GenreFilter';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function HomePage() {
  const [search, setSearch] = useState('');
  const [genreId, setGenreId] = useState('');
  const [sortBy, setSortBy] = useState('title');
  const [genres, setGenres] = useState([]);
  const [genreError, setGenreError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function fetchGenres() {
      try {
        const response = await fetch(`${API_URL}/genres`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error('Unable to load genres.');
        }

        const data = await response.json();
        setGenres(data);
      } catch (error) {
        if (error.name !== 'AbortError') {
          setGenreError(error.message);
        }
      }
    }

    fetchGenres();

    return () => controller.abort();
  }, []);

  return (
    <div className="page-container">
      <section className="hero">
        <div className="hero-content">
          <p className="eyebrow">WELCOME TO LIBRARYHUB</p>
          <h1>Discover your next <span>great read.</span></h1>
          <p>
            Explore our collection of books, discover new authors,
            and find stories worth remembering.
          </p>
          <a href="#catalog" className="hero-button">Explore Collection</a>
        </div>
        <div className="hero-decoration">📖</div>
      </section>

      <section className="catalog-section" id="catalog">
        <div className="section-heading">
          <div>
            <p className="eyebrow">OUR COLLECTION</p>
            <h2>Browse Books</h2>
            <p className="section-description">
              Find books by title, author or genre.
            </p>
          </div>
        </div>

        <div className="filter-panel">
          <SearchBar onSearch={setSearch} />

          <GenreFilter
            genres={genres}
            selectedGenre={genreId}
            onGenreChange={setGenreId}
          />

          <div className="sort-control">
            <label htmlFor="sort">Sort by</label>
            <select
              id="sort"
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
            >
              <option value="title">Title</option>
              <option value="author">Author</option>
            </select>
          </div>
        </div>

        {genreError && <p className="inline-error">{genreError}</p>}

        <BookGrid
          search={search}
          genreId={genreId}
          sortBy={sortBy}
        />
      </section>
    </div>
  );
}

export default HomePage;