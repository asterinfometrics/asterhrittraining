import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Laptop2,
  Smile,
  Users2,
  Layers,
  Cpu,
  Compass,
  Award,
  CheckCircle2,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import bgPatternImg from '../assets/images/Patterngrid.png';
import '../styles/Benefits.css';

const benefits = [
  {
    id: '01',
    icon: Laptop2,
    title: 'Practical-Oriented Training',
    metric: '100% Hands-On',
    description: 'Hands-on practice on real monthly attendance logs, salary sheets, and error-reconciliation matrices rather than dry theory.'
  },
  {
    id: '02',
    icon: Smile,
    title: 'Beginner-Friendly Learning',
    metric: 'Zero Prerequisites',
    description: 'Structured step-by-step from zero background. No prior payroll, HR, or finance expertise required to excel.'
  },
  {
    id: '03',
    icon: Users2,
    title: 'Experienced Trainers',
    metric: '10+ Yrs Industry Pros',
    description: 'Sessions conducted by veteran corporate payroll managers with deep statutory compliance expertise.'
  },
  {
    id: '04',
    icon: Layers,
    title: 'Real-World Scenarios',
    metric: 'Live Case Studies',
    description: 'Practice midway joiners, resignations, maternity leave pay, full-and-final settlements, and bonus cycles.'
  },
  {
    id: '05',
    icon: Cpu,
    title: 'Software-Based Practice',
    metric: 'Cloud HRMS & SAP',
    description: 'Hands-on exposure to standard HRMS platforms, payroll automation, and advanced Excel modeling.'
  },
  {
    id: '06',
    icon: Compass,
    title: 'Career Guidance',
    metric: '1-on-1 Mentorship',
    description: 'Personalized resume tailoring for HR & payroll roles, salary benchmarking, and profile optimization.'
  },
  {
    id: '07',
    icon: Award,
    title: 'Interview Preparation',
    metric: 'Mock HR & Tech Drills',
    description: 'Mock interviews, top 50 statutory technical questions, payroll test drills, and scenario problem-solving.'
  },
  {
    id: '08',
    icon: Sparkles,
    title: 'Flexible Learning Support',
    metric: 'Online & Classroom',
    description: 'Access recorded session reviews, continuous doubt resolution desk, and flexible batch schedules.'
  }
];

const Benefits = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = benefits[activeIndex];
  const ActiveIcon = activeItem.icon;

  const scrollToContact = (e) => {
    e.preventDefault();
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="benefits" className="benefits-section">
      {/* Background Image Matching Site Theme */}
      <div
        className="benefits-soft-bg"
        style={{ backgroundImage: `url(${bgPatternImg})` }}
      ></div>

      <div className="container benefits-container">
        <div className="benefits-header-row">
          <div className="benefits-tag-badge">
            <Sparkles size={13} className="tag-sparkle" />
            <span>Why Choose Us</span>
          </div>
          <h2 className="benefits-display-heading">
            Why Choose Our Payroll Training?
          </h2>
          <p className="benefits-subheading">
            We combine deep statutory legal knowledge with modern IT execution so you graduate with job-ready confidence.
          </p>
        </div>

        {/* Unique Non-Card Split Layout: Interactive Numbered List (Left) + Live Spotlight (Right) */}
        <div className="benefits-split-layout">
          {/* Left: Clean Editorial Numbered List (No Boxes/Cards) */}
          <div className="benefits-list-col">
            {benefits.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`benefit-list-row ${isActive ? 'is-active' : ''}`}
                >
                  <span className="row-num">{item.id}</span>
                  <span className="row-title">{item.title}</span>
                  <span className="row-metric">{item.metric}</span>
                  <ArrowRight size={16} className="row-arrow" />
                </button>
              );
            })}
          </div>

          {/* Right: Dynamic Spotlight Panel */}
          <div className="benefits-spotlight-col">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="spotlight-panel"
              >
                <div className="spotlight-top-row">
                  <div className="spotlight-icon-circle">
                    <ActiveIcon size={24} />
                  </div>
                  <span className="spotlight-metric-pill">{activeItem.metric}</span>
                </div>

                <span className="spotlight-step-label">ADVANTAGE {activeItem.id}</span>
                <h3 className="spotlight-title">{activeItem.title}</h3>
                <p className="spotlight-desc">{activeItem.description}</p>

                <div className="spotlight-divider"></div>

                <div className="spotlight-footer">
                  <div className="spotlight-included">
                    <CheckCircle2 size={15} className="included-check" />
                    <span>Included in all training tracks</span>
                  </div>
                  <a
                    href="#contact"
                    onClick={scrollToContact}
                    className="spotlight-cta-btn"
                  >
                    <span>Book Free Demo</span>
                    <span className="spotlight-btn-bubble">
                      <ArrowRight size={14} />
                    </span>
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;
