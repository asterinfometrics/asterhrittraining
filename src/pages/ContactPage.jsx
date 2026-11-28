import { motion } from 'framer-motion';
import { Sparkles, Phone, Star, ArrowRight, CheckCircle2 } from 'lucide-react';
import Contact from '../sections/Contact';
import bgPatternImg from '../assets/images/Patterngrid.png';
import heroIllusImg from '../assets/images/hero-illustration.png';
import '../styles/ContactPage.css';

const ContactPage = () => {
  const scrollToForm = (e) => {
    e.preventDefault();
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="contact-page-main">
      {/* 2-Column Split Contact Hero (Matching Reference Layout in Project Theme) */}
      <section className="cp-hero-section">
        <div
          className="cp-soft-bg"
          style={{ backgroundImage: `url(${bgPatternImg})` }}
        ></div>
        <div className="container cp-container">
          <div className="cp-hero-split">
            {/* Left Column: Heading, Subtitle & Dual Pill CTAs */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45 }}
              className="cp-hero-left"
            >
              <div className="cp-tag-badge">
                <Sparkles size={13} className="tag-sparkle" />
                <span>Contact Aster Academy</span>
              </div>
              <h1 className="cp-hero-title">
                Let&rsquo;s Plan Your HR &amp; Payroll Career
              </h1>
              <p className="cp-hero-subtitle">
                Have questions about our courses, batch timings, or corporate training? Speak with our admissions desk for instant guidance and a free demo session.
              </p>

              <div className="cp-cta-row">
                <a href="#contact" onClick={scrollToForm} className="cp-btn-primary">
                  <span>Book Free Demo</span>
                  <span className="cp-btn-bubble">
                    <ArrowRight size={14} />
                  </span>
                </a>
                <a href="tel:+919876543210" className="cp-btn-outline">
                  <Phone size={15} />
                  <span>+91 98765 43210</span>
                </a>
              </div>
            </motion.div>

            {/* Right Column: Visual + Floating Micro-UI Cards */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.1 }}
              className="cp-hero-right"
            >
              <div className="cp-visual-stage">
                <img
                  src={heroIllusImg}
                  alt="Aster Academy Admissions Advisor"
                  className="cp-hero-img"
                />

                {/* Floating Card 1: Advisor & Rating */}
                <div className="cp-float-card cp-float-left">
                  <div className="cp-float-rating">
                    <Star size={13} fill="#10B981" color="#10B981" />
                    <span><strong>4.9</strong> (500+ reviews)</span>
                  </div>
                  <div className="cp-float-user">
                    <div className="cp-float-avatar">PS</div>
                    <div>
                      <strong>Priya Sharma</strong>
                      <span>Admissions Lead</span>
                    </div>
                  </div>
                  <div className="cp-float-status">
                    <CheckCircle2 size={13} className="cp-status-check" />
                    <span>Instant Syllabus &amp; Batch Info</span>
                  </div>
                </div>

                {/* Floating Card 2: 5-Star Review */}
                <div className="cp-float-card cp-float-right">
                  <div className="cp-float-stars">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} fill="#10B981" color="#10B981" />
                    ))}
                  </div>
                  <p className="cp-float-quote">
                    &ldquo;Prompt and helpful guidance for my career transition!&rdquo;
                  </p>
                  <span className="cp-float-author">Ananya K. &bull; Placed</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Contact Form & Admissions Desk */}
      <Contact />
    </main>
  );
};

export default ContactPage;
