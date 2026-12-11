import { useEffect } from 'react';
import { BrowserRouter, Navigate, Routes, Route, useLocation } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { backendEnabled } from './services/firebaseClient';

// Layout & Global Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Modal from './components/common/Modal';
import Toast from './components/common/Toast';

// Pages
import Landing from './pages/Landing';
import Companies from './pages/Companies';
import CompanyDetail from './pages/CompanyDetail';
import Experiences from './pages/Experiences';
import ExperienceDetail from './pages/ExperienceDetail';
import Preparation from './pages/Preparation';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Submit from './pages/Submit';
import Admin from './pages/Admin';
import Questions from './pages/Questions';
import Profile from './pages/Profile';
import InterviewConnect from './pages/InterviewConnect';
import VideoSession from './pages/VideoSession';
import CandidateProfile from './pages/CandidateProfile';

// Import All Stylesheets
import './styles/global.css';
import './styles/landing.css';
import './styles/companies.css';
import './styles/company.css';
import './styles/dashboard.css';
import './styles/preparation.css';
import './styles/submit.css';
import './styles/auth.css';
import './styles/experience.css';
import './styles/experiences.css';
import './styles/connect.css';
import './styles/theme.css';
import './styles/navbar.css';
import './styles/catalog.css';

// Scroll to top helper on navigation
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function RequireAccount({ children }) {
  const { authReady, isLoggedIn } = useApp();
  const { pathname, search } = useLocation();
  if (!backendEnabled) return children;
  if (!authReady) return <main className="company-directory" role="status">Checking your session…</main>;
  return isLoggedIn ? children : <Navigate to="/login" replace state={{ returnTo: pathname + search }} />;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Navbar />

        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/companies" element={<Companies />} />
          <Route path="/company/:slug" element={<CompanyDetail />} />
          <Route path="/experiences" element={<Experiences />} />
          <Route path="/experience/:id" element={<ExperienceDetail />} />
          <Route path="/preparation" element={<Preparation />} />
          <Route path="/dashboard" element={<RequireAccount><Dashboard /></RequireAccount>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/submit" element={<RequireAccount><Submit /></RequireAccount>} />
          <Route path="/admin" element={<RequireAccount><Admin /></RequireAccount>} />
          <Route path="/questions" element={<Questions />} />
          <Route path="/profile" element={<RequireAccount><Profile /></RequireAccount>} />
          <Route path="/interview-connect" element={<InterviewConnect />} />
          <Route path="/video-session" element={<RequireAccount><VideoSession /></RequireAccount>} />
          <Route path="/candidate/:id" element={<CandidateProfile />} />
        </Routes>

        <Footer />
        <Modal />
        <Toast />
      </BrowserRouter>
    </AppProvider>
  );
}
