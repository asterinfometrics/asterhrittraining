import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap,
  Building2,
  UserCheck,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Award,
  Users,
  Briefcase
} from 'lucide-react';
import '../styles/EmpoweringShowcase.css';

const steps = [
  {
    id: 0,
    tabName: 'College Training',
    tag: 'CAMPUS TO CORPORATE',
    title: 'College Training Program',
    desc: 'Empowering campus graduates with practical payroll software skills, labor laws, and direct recruitment drives.',
    icon: GraduationCap,
    screenTag: 'Campus Batch Portal',
    laptopContent: {
      heroBadge: 'Academic HR Partner',
      mainHeading: 'College Training & Placements',
      subText: 'Real-world statutory compliance and live HRMS tools embedded into academic curricula.',
      stats: [
        { label: 'Colleges Partnered', val: '25+' },
        { label: 'Students Placed', val: '1,400+' },
        { label: 'Campus Drive Success', val: '94%' }
      ],
      features: [
        'Dedicated On-Campus / Online Batch Delivery',
        'Direct Training on Keka, GreytHR & Excel MIS',
        'Resume Building & Corporate HR Mock Interviews',
        'Official ISO & Payroll Certification'
      ],
      ctaText: 'Explore Campus Program'
    }
  },
  {
    id: 1,
    tabName: 'Corporate Training',
    tag: 'ENTERPRISE UPSKILLING',
    title: 'Corporate Training Solutions',
    desc: 'Upskilling enterprise HR, operations, and finance teams to execute 100% compliant payroll and automated processes.',
    icon: Building2,
    screenTag: 'Enterprise Dashboard',
    laptopContent: {
      heroBadge: 'Corporate Workforce Engine',
      mainHeading: 'Enterprise Payroll Mastery',
      subText: 'Customized workforce training designed for modern HR departments and enterprise payroll divisions.',
      stats: [
        { label: 'Corporate Clients', val: '80+' },
        { label: 'Compliance Rate', val: '100%' },
        { label: 'Time Saved', val: '65%' }
      ],
      features: [
        'Customized Syllabus tailored to your Company Policy',
        'Statutory Audit, Labor Codes & Tax Structuring',
        'Smart Migration. Zero Errors.',
        'Weekend & Executive Schedule Delivery'
      ],
      ctaText: 'Book Corporate Workshop'
    }
  },
  {
    id: 2,
    tabName: 'Individual (One on One)',
    tag: 'PERSONALIZED COACHING',
    title: 'Individual 1-on-1 Mentorship',
    desc: 'Intensive private mentoring with senior payroll specialists for career changers and aspiring HR leads.',
    icon: UserCheck,
    screenTag: '1-on-1 Private Desk',
    laptopContent: {
      heroBadge: 'Private Career Coach',
      mainHeading: '1-on-1 Private Mentorship',
      subText: 'Personalized attention with flexible pacing, portfolio projects, and direct salary negotiation coaching.',
      stats: [
        { label: '1-on-1 Attention', val: '100%' },
        { label: 'Salary Hike Avg', val: '45%' },
        { label: 'Mock Interviews', val: '5+' }
      ],
      features: [
        '100% Dedicated Senior Mentor for every session',
        'Live Real-Company Payslips & Capstone Projects',
        'Flexible Doubt-Clearing Sessions',
        'Guaranteed Interview Opportunities'
      ],
      ctaText: 'Start 1-on-1 Coaching'
    }
  }
];

const EmpoweringShowcase = () => {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef(null);

  // Scroll detection to cycle steps based on user scroll position
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const sectionHeight = sectionRef.current.offsetHeight;
      const windowHeight = window.innerHeight;

      // Calculate progress through this section (0 to 1)
      const scrollProgress = Math.min(
        Math.max(-rect.top / (sectionHeight - windowHeight), 0),
        1
      );

      // Divide scroll progress into 3 distinct steps
      if (scrollProgress < 0.33) {
        setActiveStep(0);
      } else if (scrollProgress < 0.66) {
        setActiveStep(1);
      } else {
        setActiveStep(2);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const current = steps[activeStep];
  const Icon = current.icon;

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) {
      const navOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section ref={sectionRef} id="empowering-showcase" className="empowering-section">
      {/* Scroll Pin Container */}
      <div className="empowering-sticky-wrapper">
        <div className="container empowering-container">

          {/* Main Top Header: User requested exact title */}
          <div className="empowering-header-row">
            <span className="empowering-eyebrow">
              <Sparkles size={14} /> Our Mission & Vision
            </span>
            <h2 className="empowering-display-title">
              Empowering Talent. Transforming Careers. Future Leaders.
            </h2>
          </div>

          {/* 2-Column Split: Left Title & Info, Right Laptop Mockup */}
          <div className="empowering-split-grid">

            {/* LEFT SIDE: Dynamic Step Content & Stepper Indicators */}
            <div className="empowering-left-col">
              {/* Stepper Navigation Pills */}
              <div className="empowering-tabs-pills">
                {steps.map((st, idx) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`empowering-tab-btn ${idx === activeStep ? 'active' : ''}`}
                  >
                    <span className="tab-number">0{idx + 1}</span>
                    <span className="tab-label">{st.tabName}</span>
                  </button>
                ))}
              </div>

              {/* Animated Text Content for Left Side */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="step-content-card"
                >
                  <div className="step-tag-row">
                    <span className="step-kicker">{current.tag}</span>
                    <div className="step-badge">
                      <Icon size={16} />
                      <span>Track {current.id + 1} of 3</span>
                    </div>
                  </div>

                  <h3 className="step-title">{current.title}</h3>
                  <p className="step-description">{current.desc}</p>

                  <div className="step-highlights-list">
                    {current.laptopContent.features.slice(0, 3).map((feat, fIdx) => (
                      <div key={fIdx} className="step-highlight-item">
                        <CheckCircle2 size={16} className="highlight-check" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={scrollToContact}
                    className="step-cta-btn step-cta-capsule"
                  >
                    <span className="step-btn-badge">TRACK 0{current.id + 1}</span>
                    <span className="step-btn-text">{current.laptopContent.ctaText}</span>
                    <span className="step-btn-bubble">
                      <ArrowRight size={14} />
                    </span>
                  </button>
                </motion.div>
              </AnimatePresence>

              {/* Scroll Indicator Prompt */}
              <div className="scroll-hint-bar">
                <div className="scroll-dots">
                  {steps.map((_, dotIdx) => (
                    <span
                      key={dotIdx}
                      className={`dot-pill ${dotIdx === activeStep ? 'active-dot' : ''}`}
                    />
                  ))}
                </div>
                <span className="scroll-hint-text">Scroll down to explore tracks</span>
              </div>
            </div>

            {/* RIGHT SIDE: Interactive Realistic Laptop Mockup */}
            <div className="empowering-right-col">
              <div className="laptop-device">
                {/* Laptop Camera & Bezel */}
                <div className="laptop-screen-bezel">
                  <div className="laptop-camera"></div>

                  {/* Inside Laptop Screen */}
                  <div className="laptop-screen-content">
                    {/* Laptop Screen Top Header */}
                    <div className="screen-browser-bar">
                      <div className="browser-dots">
                        <span className="b-dot red"></span>
                        <span className="b-dot yellow"></span>
                        <span className="b-dot green"></span>
                      </div>
                      <div className="browser-address">
                        portal.astertraining.com/{current.id === 0 ? 'college' : current.id === 1 ? 'corporate' : 'one-on-one'}
                      </div>
                      <div className="browser-status">
                        <ShieldCheck size={12} /> {current.screenTag}
                      </div>
                    </div>

                    {/* Dynamic Laptop Screen Body */}
                    <div className="screen-inner-viewport">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={current.id}
                          initial={{ opacity: 0, scale: 0.96 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 1.04 }}
                          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                          className="screen-layout-card"
                        >
                          {/* Inner Screen Banner */}
                          <div className="screen-top-banner">
                            <span className="screen-hero-badge">
                              <Sparkles size={11} /> {current.laptopContent.heroBadge}
                            </span>
                            <h4 className="screen-hero-heading">{current.laptopContent.mainHeading}</h4>
                            <p className="screen-hero-subtext">{current.laptopContent.subText}</p>
                          </div>

                          {/* Inner Screen Stats Grid */}
                          <div className="screen-stats-grid">
                            {current.laptopContent.stats.map((st, sIdx) => (
                              <div key={sIdx} className="screen-stat-box">
                                <strong className="screen-stat-val">{st.val}</strong>
                                <span className="screen-stat-lbl">{st.label}</span>
                              </div>
                            ))}
                          </div>

                          {/* Inner Screen Features */}
                          <div className="screen-features-card">
                            <span className="screen-card-label">Curriculum Highlights</span>
                            <div className="screen-checklist">
                              {current.laptopContent.features.map((item, iIdx) => (
                                <div key={iIdx} className="screen-check-row">
                                  <CheckCircle2 size={13} className="screen-check-icon" />
                                  <span>{item}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </div>
                </div>

                {/* Laptop Base / Keyboard Deck */}
                <div className="laptop-base">
                  <div className="laptop-notch"></div>
                </div>
                <div className="laptop-base-shadow"></div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default EmpoweringShowcase;
