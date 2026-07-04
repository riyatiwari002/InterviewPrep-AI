import { useState, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { UserContext, UserProvider } from './context/UserContext';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import InterviewPrep from './pages/InterviewPrep';

function AppContent() {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const { user, loading } = useContext(UserContext);

  if (loading) return null;

  return (
    <Router>
      <div className="min-h-screen bg-slate-950 font-sans antialiased">
        <Navbar onAuthOpen={() => setIsAuthOpen(true)} />
        <Routes>
          <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Landing onAuthOpen={() => setIsAuthOpen(true)} />} />
          <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/" />} />
          <Route path="/session/:id" element={user ? <InterviewPrep /> : <Navigate to="/" />} />
        </Routes>
        <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
      </div>
    </Router>
  );
}

export default function App() {
  return (
    <UserProvider>
      <AppContent />
    </UserProvider>
  );
}