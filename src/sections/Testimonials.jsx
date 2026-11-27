import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star,
  Quote,
  Sparkles,
  CheckCircle2,
  ThumbsUp,
  Search
} from 'lucide-react';
import bgPatternImg from '../assets/images/Patterngrid.png';
import '../styles/Testimonials.css';

const StarRow = ({ count = 5 }) => (
  <div className="testi-stars" aria-label={`${count} out of 5 stars`}>
    {Array.from({ length: count }).map((_, i) => (
      <Star key={i} size={13} fill="#10B981" color="#10B981" />
    ))}
  </div>
);

const testimonialPages = [
  {
    featured: {
      initials: 'AK',
      name: 'Ananya Krishnan',
      role: 'Payroll Executive • Placed at FinEdge',
      quote: '"Hands-on PF, ESI & SAP HCM labs got me placed within 3 weeks!"',
      body: 'The practical payroll runs and real statutory portal training gave me complete confidence during my technical interviews.',
      tags: ['Practical Labs', 'Placement Support']
    },
    navy: {
      badge: 'Verified Alumni',
      title: 'Incredible practical training',
      body: '"From CTC structuring to Form 16 & 24Q filing, every session felt like working in a real corporate HR team."',
      author: 'Karthik Raja • HR Analyst'
    },
    compact: {
      initials: 'SM',
      name: 'Sneha Menon',
      role: 'SAP HR Associate',
      score: '5.0',
      body: '"Beginner-friendly yet deeply technical. Mastering Advanced Excel & Zoho People helped me switch from admin to HR."'
    },
    wide: {
      body: '"The mock interviews and statutory compliance drills made all the difference. I cleared my Payroll Specialist round on the very first attempt."',
      author: 'Divya Bharathi',
      role: 'Compliance Executive'
    }
  },
  {
    featured: {
      initials: 'RV',
      name: 'Rahul Venkatesh',
      role: 'Senior Payroll Analyst • Placed at Infosys BPM',
      quote: '"Real-world F&F settlements and TDS 24Q practice set me apart."',
      body: 'Every class focused on actual corporate scenarios—arrear calculations, LOP adjustments, and EPFO ECR file generation.',
      tags: ['TDS & Form 16', 'Corporate Ready']
    },
    navy: {
      badge: 'Verified Alumni',
      title: 'Zero to SAP HCM confident',
      body: '"I had zero HR background. The structured step-by-step mentorship helped me land an HRIS Analyst offer in 30 days."',
      author: 'Meenakshi Sundaram • HRIS Analyst'
    },
    compact: {
      initials: 'AP',
      name: 'Arjun Prasad',
      role: 'MIS & HR Analytics Executive',
      score: '5.0',
      body: '"The Advanced Excel, Pivot Tables, and HR dashboard modules saved me hours at work and earned me a promotion."'
    },
    wide: {
      body: '"Trainers are actual corporate payroll leads who explain why each statutory rule matters, not just textbook definitions."',
      author: 'Nithya Shree',
      role: 'HR Operations Specialist'
    }
  },
  {
    featured: {
      initials: 'PK',
      name: 'Praveen Kumar',
      role: 'HR & Payroll Coordinator • Placed at Zoho Corp',
      quote: '"Live Keka & GreytHR simulations made onboarding effortless."',
      body: 'Practicing bulk employee imports, biometric attendance sync, and bank disbursement files prepared me for day one on the job.',
      tags: ['Cloud HRMS', 'Live Projects']
    },
    navy: {
      badge: 'Verified Alumni',
      title: 'Best statutory compliance course',
      body: '"Clear explanation of New Labour Codes, PT slabs, and ESI thresholds. Essential for anyone aiming for HR Compliance roles."',
      author: 'Deepika Nair • HR Compliance Lead'
    },
    compact: {
      initials: 'VS',
      name: 'Vikram Subramanian',
      role: 'Payroll Specialist',
      score: '5.0',
      body: '"The 1-on-1 resume review and mock HR rounds gave me the edge to negotiate a 40% salary hike."'
    },
    wide: {
      body: '"Flexible weekend batches allowed me to upskill alongside my job and transition smoothly into a dedicated Payroll Analyst role."',
      author: 'Swathi Lakshmi',
      role: 'Payroll Operations Associate'
    }
  }
];

const Testimonials = () => {
  const [pageIndex, setPageIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setPageIndex((prev) => (prev === testimonialPages.length - 1 ? 0 : prev + 1));
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused]);

  const current = testimonialPages[pageIndex];

  return (
    <section
      id="testimonials"
      className="testimonials-section"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Image Matching Site Theme */}
      <div
        className="testimonials-soft-bg"
        style={{ backgroundImage: `url(${bgPatternImg})` }}
      ></div>

      <div className="container testimonials-container">
        {/* Section Header */}
        <div className="testimonials-header-row">
          <div className="testimonials-tag-badge">
            <Sparkles size={13} className="tag-sparkle" />
            <span>✨ Student Success Stories</span>
          </div>
          <h2 className="testimonials-display-heading">
            Trusted by HR &amp; Payroll Professionals
          </h2>
          <p className="testimonials-subheading">
            Real feedback from graduates who transitioned into high-growth Payroll, Compliance, and SAP HCM roles.
          </p>
        </div>

        {/* Bento Testimonial Grid (Auto-advancing) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={pageIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="testi-bento-grid"
          >
            {/* 1. Featured Large Review Card */}
            <div className="testi-card testi-featured-card">
              <div className="testi-card-top">
                <div className="testi-user-row">
                  <div className="testi-avatar-badge">{current.featured.initials}</div>
                  <div>
                    <h4 className="testi-user-name">{current.featured.name}</h4>
                    <span className="testi-user-role">{current.featured.role}</span>
                  </div>
                </div>
                <div className="testi-star-pill">
                  <StarRow />
                </div>
              </div>

              <h3 className="testi-featured-quote">{current.featured.quote}</h3>
              <p className="testi-body-text">{current.featured.body}</p>
              <div className="testi-tags-row">
                <span className="testi-green-tag">💼 {current.featured.tags[0]}</span>
                <span className="testi-blue-tag">🎯 {current.featured.tags[1]}</span>
              </div>
            </div>

            {/* 2. Dark Corporate Blue Spotlight Card */}
            <div className="testi-card testi-navy-card">
              <div className="testi-navy-top">
                <span className="testi-date-chip">✅ {current.navy.badge}</span>
                <Quote size={18} className="testi-quote-icon" />
              </div>
              <h3 className="testi-navy-title">{current.navy.title}</h3>
              <p className="testi-navy-desc">{current.navy.body}</p>
              <div className="testi-navy-footer">
                <StarRow />
                <span className="testi-navy-author">{current.navy.author}</span>
              </div>
            </div>

            {/* 3. Micro-Widget: Service Rating 99+ */}
            <div className="testi-card testi-rating-widget">
              <span className="widget-float-badge">99+</span>
              <h4 className="widget-title">⭐ Student Rating</h4>
              <div className="widget-rating-row">
                <Star size={14} fill="#10B981" color="#10B981" />
                <span><strong>4.9/5</strong> from 500+ learners</span>
              </div>
            </div>

            {/* 4. Compact Quote Card */}
            <div className="testi-card testi-compact-card">
              <div className="testi-compact-top">
                <div className="testi-avatar-badge blue">{current.compact.initials}</div>
                <div className="testi-compact-meta">
                  <h4 className="testi-user-name">{current.compact.name}</h4>
                  <span className="testi-user-role">{current.compact.role}</span>
                </div>
                <span className="testi-score-tag">{current.compact.score}</span>
              </div>
              <p className="testi-body-text">{current.compact.body}</p>
            </div>

            {/* 5. Micro-Widget: Feedback 100% Slider + Search Pill */}
            <div className="testi-card testi-feedback-widget">
              <div className="feedback-search-pill">
                <Search size={13} className="search-icon" />
                <span>Verified Student Reviews</span>
                <CheckCircle2 size={14} className="verified-icon" />
              </div>
              <div className="feedback-slider-box">
                <div className="feedback-label-row">
                  <span>Placement Satisfaction</span>
                  <span className="feedback-100-badge">100%</span>
                </div>
                <div className="feedback-track">
                  <div className="feedback-fill"></div>
                  <div className="feedback-thumb"></div>
                </div>
              </div>
            </div>

            {/* 6. Wide Bottom Quote Card */}
            <div className="testi-card testi-wide-card">
              <StarRow />
              <p className="testi-body-text">{current.wide.body}</p>
              <div className="testi-wide-footer">
                <span className="testi-green-tag">
                  👍 Recommended
                </span>
                <div className="testi-wide-author">
                  <strong>{current.wide.author}</strong>
                  <span>{current.wide.role}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Auto-Move Indicator Dots (No Arrows) */}
        <div className="testi-pagination-bar">
          <div className="testi-dots-group">
            {testimonialPages.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setPageIndex(idx)}
                className={`testi-dot-btn ${idx === pageIndex ? 'active' : ''}`}
                aria-label={`Testimonial set ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
