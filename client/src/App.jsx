
import { Routes, Route, Link } from 'react-router-dom';

import HomePage from './pages/HomePage';
import BookDetail from './pages/BookDetail';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ReadingListPage from './pages/ReadingListPage';
import SpaceBookingPage from './pages/SpaceBookingPage';

import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import { ReadingListProvider } from './context/ReadingListContext';

function App() {
  return (
    <ReadingListProvider>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />

          <Route path="/books/:id" element={<BookDetail />} />

          <Route path="/login" element={<LoginPage />} />

          <Route path="/register" element={<RegisterPage />} />

          <Route path="/reading-list" element={<ReadingListPage />} />

          <Route
            path="/space-booking"
            element={
              <ProtectedRoute>
                <SpaceBookingPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="*"
            element={
              <div className="not-found">
                <h1>404</h1>
                <p>Page not found.</p>
                <Link to="/">Return home</Link>
              </div>
            }
          />
        </Routes>
      </main>

      <footer className="site-footer">
        <p>LibraryHub — Your gateway to knowledge.</p>
      </footer>
    </ReadingListProvider>
  );
}

export default App;
