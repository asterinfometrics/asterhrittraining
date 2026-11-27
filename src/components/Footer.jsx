import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ArrowUp,
  Award,
  Briefcase
} from 'lucide-react';
import { FaLinkedinIn, FaTwitter, FaFacebookF, FaYoutube } from 'react-icons/fa';
import logoImg from '../assets/images/logo.webp';
import bgPatternImg from '../assets/images/Patterngrid.png';
import '../styles/Footer.css';

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Courses', href: '#highlights' },
  { name: 'How It Works', href: '#how-it-works' },
  { name: 'Software & Tools', href: '#software-tools' },
  { name: 'Why Choose Us', href: '#benefits' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Contact', href: '#contact' }
];

const courseModules = [
  { name: 'Payroll Management Training', href: '#highlights' },
  { name: 'HR Management Training', href: '#highlights' },
  { name: 'SAP HR / HCM Training', href: '#highlights' },
  { name: 'HR Analytics & Advanced Excel', href: '#highlights' },
  { name: 'Statutory Compliance Training', href: '#highlights' },
  { name: 'HRMS & HR Software Training', href: '#highlights' }
];

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const navOffset = 90;
      const targetPos = target.getBoundingClientRect().top + window.pageYOffset - navOffset;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    }
  };

  return (
    <footer className="footer-section">
      {/* Background Image Matching Site Theme */}
      <div
        className="footer-soft-bg"
        style={{ backgroundImage: `url(${bgPatternImg})` }}
      ></div>
      <div className="container footer-container">
        <div className="footer-grid">
          {/* Col 1: Brand Info */}
          <div className="footer-col brand-col">
            <div className="footer-logo">
              <img src={logoImg} alt="Aster IT Logo" className="footer-logo-img" />
            </div>

            <p className="footer-about">
              Empowering aspiring HR professionals, commerce graduates, and IT operators with industry-standard payroll management, statutory compliance mastery, and live HRMS skills.
            </p>

            <div className="footer-meta-badges">
              <div className="meta-item">
                <Award size={15} className="meta-icon" />
                <span>Industry-Aligned Curriculum</span>
              </div>
              <div className="meta-item">
                <Briefcase size={15} className="meta-icon" />
                <span>100% Practical Labs &amp; Placement</span>
              </div>
            </div>

            <div className="social-links">
              <a href="#social" aria-label="LinkedIn" className="social-btn"><FaLinkedinIn size={15} /></a>
              <a href="#social" aria-label="Twitter" className="social-btn"><FaTwitter size={15} /></a>
              <a href="#social" aria-label="Facebook" className="social-btn"><FaFacebookF size={15} /></a>
              <a href="#social" aria-label="YouTube" className="social-btn"><FaYoutube size={15} /></a>
            </div>
          </div>

          {/* Col 2: Quick Navigation */}
          <div className="footer-col">
            <h4 className="footer-heading">Quick Navigation</h4>
            <ul className="footer-list">
              {quickLinks.map((item, idx) => (
                <li key={idx}>
                  <a href={item.href} onClick={(e) => handleLinkClick(e, item.href)}>
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Training Courses */}
          <div className="footer-col">
            <h4 className="footer-heading">Our Courses</h4>
            <ul className="footer-list">
              {courseModules.map((item, idx) => (
                <li key={idx}>
                  <a href={item.href} onClick={(e) => handleLinkClick(e, item.href)}>
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div className="footer-col">
            <h4 className="footer-heading">Admissions Desk</h4>
            <ul className="footer-contact-list">
              <li>
                <Phone size={15} className="contact-list-icon" />
                <span>+91 98765 43210</span>
              </li>
              <li>
                <Mail size={15} className="contact-list-icon" />
                <span>admissions@asterit.in</span>
              </li>
              <li>
                <Clock size={15} className="contact-list-icon" />
                <span>Mon – Sat • 9:00 AM – 7:00 PM</span>
              </li>
              <li>
                <MapPin size={15} className="contact-list-icon" />
                <span>Online Live &amp; Classroom Labs</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="footer-bottom-bar">
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} Aster IT Payroll &amp; HR Training. All rights reserved.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="scroll-top-btn"
            aria-label="Scroll to top"
          >
            <span>Back to Top</span>
            <span className="scroll-top-bubble">
              <ArrowUp size={14} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
