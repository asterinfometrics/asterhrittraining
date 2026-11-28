import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronRight } from 'lucide-react';
import logoImg from '../assets/images/logo.webp';
import '../styles/Navbar.css';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Course', href: '#highlights' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = ({ currentPage = 'home', onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Detect active section on scroll
      const sections = navLinks.map(link => link.href.substring(1));
      const scrollPosition = window.scrollY + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (href === '#about') {
      if (onNavigate) onNavigate('about');
      return;
    }
    if (href === '#contact') {
      if (onNavigate) onNavigate('contact');
      return;
    }
    if (currentPage !== 'home' && onNavigate) {
      onNavigate('home', href);
      return;
    }
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const navOffset = 95;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <div className={`navbar-island ${isScrolled ? 'floating-island' : ''}`}>
          {/* Brand Logo */}
          <a href="#home" className="navbar-logo" onClick={(e) => handleLinkClick(e, '#home')}>
            <img src={logoImg} alt="Aster IT Logo" className="navbar-logo-img" />
          </a>

          {/* Desktop Nav Links */}
          <nav className="desktop-nav">
            <ul className="nav-list">
              {navLinks.map((link) => {
                const sectionId = link.href.substring(1);
                const isActive =
                  currentPage === 'about'
                    ? sectionId === 'about'
                    : currentPage === 'contact'
                      ? sectionId === 'contact'
                      : sectionId === 'home';
                return (
                  <li key={link.name} className="nav-item">
                    <a
                      href={link.href}
                      className={`nav-link ${isActive ? 'active' : ''}`}
                      onClick={(e) => handleLinkClick(e, link.href)}
                    >
                      {link.name}
                      {isActive && (
                        <motion.div
                          layoutId="activeUnderline"
                          className="active-indicator"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right CTA Button: Capsule Pill with Circular Icon Bubble */}
          <div className="navbar-cta-group">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="nav-contact-pill-btn"
            >
              <span className="pill-text">Contact us</span>
              <span className="pill-circle-bubble">
                <ArrowUpRight size={15} />
              </span>
            </a>

            {/* Unique Animated Staggered Hamburger Toggle */}
            <button
              className={`mobile-toggle-btn ${mobileMenuOpen ? 'is-open' : ''}`}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close Navigation Menu' : 'Open Navigation Menu'}
            >
              <span className="hb-line hb-line-1"></span>
              <span className="hb-line hb-line-2"></span>
              <span className="hb-line hb-line-3"></span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mobile-drawer"
          >
            <div className="container mobile-drawer-inner">
              <ul className="mobile-nav-list">
                {navLinks.map((link) => (
                  <li key={link.name} className="mobile-nav-item">
                    <a
                      href={link.href}
                      className="mobile-nav-link"
                      onClick={(e) => handleLinkClick(e, link.href)}
                    >
                      <span>{link.name}</span>
                      <ChevronRight size={16} className="drawer-arrow" />
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mobile-cta-wrapper">
                <a
                  href="#contact"
                  className="nav-contact-pill-btn mobile-pill"
                  onClick={(e) => handleLinkClick(e, '#contact')}
                >
                  <span className="pill-text">Contact us</span>
                  <span className="pill-circle-bubble">
                    <ArrowUpRight size={15} />
                  </span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
