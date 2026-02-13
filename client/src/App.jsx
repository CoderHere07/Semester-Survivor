import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import BattleArena from './components/BattleArena';
import Leaderboard from './components/Leaderboard';
import NotificationToast from './components/NotificationToast';
import HowToPlay from './components/HowToPlay';

// Protected Route Component
const PrivateRoute = ({ children }) => {
  const { user } = useSelector((state) => state.auth);
  // Also check check token presence for persistence if state is lost on refresh (handled in slice init)
  const token = localStorage.getItem('token');
  return user || token ? children : <Navigate to="/login" />;
};

import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { loadUser } from './store/authSlice';

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(loadUser());
  }, [dispatch]);

  return (
    <Router>
      <div className="app-container text-light min-vh-100 d-flex flex-column">
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark border-bottom border-secondary mb-4">
          <div className="container">
            <a className="navbar-brand fw-bold" href="/">Semester Survivor</a>
            <div className="navbar-nav ms-auto">
              {/* Navigation items can go here */}
            </div>
          </div>
        </nav>

        <div className="container flex-grow-1">
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route
              path="/"
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/battle"
              element={
                <PrivateRoute>
                  <BattleArena />
                </PrivateRoute>
              }
            />
            <Route
              path="/leaderboard"
              element={
                <PrivateRoute>
                  <Leaderboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/how-to-play"
              element={
                <PrivateRoute>
                  <HowToPlay />
                </PrivateRoute>
              }
            />
          </Routes>
        </div>
        <NotificationToast />

        <footer className="bg-dark text-secondary text-center py-3 mt-4 border-top border-secondary">
          <p className="mb-0">Semester Survivor &copy; 2026</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
