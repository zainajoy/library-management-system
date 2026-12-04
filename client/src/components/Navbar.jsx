
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext';

function Navbar() {
  const { readingList } = useReadingList();
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('user'));
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const updateUser = () => {
      try {
        setUser(JSON.parse(localStorage.getItem('user')));
      } catch {
        setUser(null);
      }
    };

    window.addEventListener('authChanged', updateUser);
    return () => window.removeEventListener('authChanged', updateUser);
  }, []);

  function handleLogout() {
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    setUser(null);
    window.dispatchEvent(new Event('authChanged'));
  }

  return (
    <header className="site-header">
      <div className="nav-container">
        <Link to="/" className="brand">
          <span className="brand-icon">📚</span>
          Library<span>Hub</span>
        </Link>

        <nav className="main-nav">
          <Link to="/">Home</Link>
          <Link to="/reading-list">
            Reading List ({readingList.length})
          </Link>
          <Link to="/space-booking">Book a Space</Link>

          {user ? (
            <>
              <span className="nav-user">
                Hello, {user.name}
              </span>
              <button type="button" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
