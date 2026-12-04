import { Routes, Route, Link } from 'react-router-dom';
import HomePage from './pages/HomePage';
import BookDetail from './pages/BookDetail';

function App() {
  return (
    <>
      <header className="site-header">
        <div className="nav-container">
          <Link to="/" className="brand">
            <span className="brand-icon">📚</span>
            Library<span>Hub</span>
          </Link>

          <nav>
            <Link to="/">Home</Link>
            <a href="#catalog">Browse Books</a>
          </nav>
        </div>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/books/:id" element={<BookDetail />} />
          <Route path="*" element={<div className="not-found"><h1>404</h1><p>Page not found.</p><Link to="/">Return home</Link></div>} />
        </Routes>
      </main>

      <footer className="site-footer">
        <p>LibraryHub — Your gateway to knowledge.</p>
      </footer>
    </>
  );
}

export default App;