import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import './styles/global.css';
import './styles/components.css';
import './styles/Hero.css';
import './styles/TrustBanner.css';
import './styles/EmpoweringShowcase.css';
import './styles/About.css';

const getPageFromPath = () => {
  if (window.location.pathname === '/about') return 'about';
  if (window.location.pathname === '/contact') return 'contact';
  return 'home';
};

function App() {
  const [currentPage, setCurrentPage] = useState(getPageFromPath);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage(getPageFromPath());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (page, hash) => {
    setCurrentPage(page);
    const targetUrl =
      page === 'about' ? '/about' : page === 'contact' ? '/contact' : (hash ? `/${hash}` : '/');
    if (window.location.pathname + window.location.hash !== targetUrl) {
      window.history.pushState({}, '', targetUrl);
    }

    if (hash && page === 'home') {
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) {
          const offsetPosition = el.getBoundingClientRect().top + window.pageYOffset - 90;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="app-layout">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      {currentPage === 'about' ? (
        <AboutPage onNavigate={handleNavigate} />
      ) : currentPage === 'contact' ? (
        <ContactPage />
      ) : (
        <Home />
      )}
      <Footer />
    </div>
  );
}

export default App;
