import { motion } from 'framer-motion';
import {
  Sparkles,
  Award,
  Users,
  Building2,
  Target,
  Eye,
  CheckCircle2,
  Laptop2,
  ShieldCheck,
  Briefcase,
  ArrowRight,
  Layers,
  BookOpen,
  Lightbulb,
  Rocket
} from 'lucide-react';
import bgPatternImg from '../assets/images/Patterngrid.png';
import WhoWeAre from '../sections/WhoWeAre';
import '../styles/AboutPage.css';

const whyChooseItems = [
  {
    icon: Laptop2,
    title: '100% Practical Labs',
    desc: 'Hands-on training on live cloud HRMS, SAP HCM, and real monthly payroll runs.'
  },
  {
    icon: Users,
    title: 'Veteran Corporate Mentors',
    desc: 'Learn directly from senior payroll managers with 10+ years of compliance experience.'
  },
  {
    icon: ShieldCheck,
    title: 'Zero Prerequisites',
    desc: 'Beginner-friendly step-by-step curriculum designed for graduates and career switchers.'
  },
  {
    icon: Briefcase,
    title: 'Dedicated Placement Support',
    desc: 'Resume building, mock HR & technical interviews, and direct corporate referrals.'
  }
];

const approachSteps = [
  {
    num: '01',
    title: 'Conceptual & Legal Mastery',
    desc: 'Understand Indian Wage Codes, CTC structuring, PF, ESI, PT, and TDS rules from the ground up.',
    icon: BookOpen
  },
  {
    num: '02',
    title: 'Live Software Execution',
    desc: 'Configure payroll rules and run monthly salaries on SAP HCM, Keka, Zoho People, and Advanced Excel.',
    icon: Layers
  },
  {
    num: '03',
    title: 'Corporate Audit & Placement',
    desc: 'Complete real-world F&F settlements, Form 16/24Q filings, and mock interviews for job readiness.',
    icon: Award
  }
];

const differentiators = [
  'Live EPFO, ESIC & TRACES portal walkthroughs instead of static slides',
  'Real corporate salary sheets, biometric logs & LOP reconciliation',
  'Small batch sizes with 1-on-1 doubt resolution & recorded backups',
  'Industry-recognized certification aligned with HR & Payroll hiring standards'
];

const AboutPage = ({ onNavigate }) => {
  const handleBookDemo = (e) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('home', '#contact');
    } else {
      const el = document.getElementById('contact');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="about-page-main">
      {/* 01. About Hero Section */}
      <section className="ap-section about-hero-section">
        <div
          className="ap-soft-bg"
          style={{ backgroundImage: `url(${bgPatternImg})` }}
        ></div>
        <div className="container ap-container">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="ap-hero-content"
          >
            <div className="ap-tag-badge">
              <Sparkles size={13} className="tag-sparkle" />
              <span>About Aster Academy</span>
            </div>
            <h1 className="ap-hero-title">
              Empowering Careers in Payroll &amp; HR IT
            </h1>
            <p className="ap-hero-subtitle">
              We bridge the gap between academic theory and real-world corporate HR operations through hands-on payroll software labs, statutory compliance mastery, and dedicated placement support.
            </p>

            <div className="ap-stats-strip">
              <div className="ap-stat-pill">
                <strong>1,400+</strong>
                <span>Students Placed</span>
              </div>
              <div className="ap-stat-pill">
                <strong>25+</strong>
                <span>Partner Colleges</span>
              </div>
              <div className="ap-stat-pill">
                <strong>100%</strong>
                <span>Practical Training</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 02. Who We Are (Separate Section Component) */}
      <WhoWeAre />

      {/* 03. Our Mission & Vision (4-Circle Interlocking Design in Theme Colors) */}
      <section className="ap-section mission-vision-section">
        <div
          className="ap-soft-bg"
          style={{ backgroundImage: `url(${bgPatternImg})` }}
        ></div>
        <div className="container ap-container">
          <div className="ap-header-center">
            <div className="ap-tag-badge">
              <Sparkles size={13} className="tag-sparkle" />
              <span>Fitting the Pieces Together</span>
            </div>
            <h2 className="ap-section-heading">Our Mission &amp; Vision</h2>
          </div>

          <div className="ap-rings-row">
            <div className="ap-ring-item ring-green-deep">
              <div className="ap-ring-circle">
                <Target size={22} className="ap-ring-icon" />
                <h3 className="ap-ring-title">Mission</h3>
                <p className="ap-ring-desc">
                  Who we are &amp; empowering careers with practical payroll &amp; HR skills.
                </p>
              </div>
            </div>

            <div className="ap-ring-item ring-blue">
              <div className="ap-ring-circle">
                <Lightbulb size={22} className="ap-ring-icon" />
                <h3 className="ap-ring-title">Vision</h3>
                <p className="ap-ring-desc">
                  To be the trusted benchmark for job-ready HR &amp; Payroll IT education.
                </p>
              </div>
            </div>

            <div className="ap-ring-item ring-green">
              <div className="ap-ring-circle">
                <Rocket size={22} className="ap-ring-icon" />
                <h3 className="ap-ring-title">Strategy</h3>
                <p className="ap-ring-desc">
                  Live cloud HRMS labs, statutory portals &amp; veteran corporate mentorship.
                </p>
              </div>
            </div>

            <div className="ap-ring-item ring-navy">
              <div className="ap-ring-circle">
                <Award size={22} className="ap-ring-icon" />
                <h3 className="ap-ring-title">Goals</h3>
                <p className="ap-ring-desc">
                  100% practical mastery, mock interviews &amp; direct job placements.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 04. Why Choose Our Training? */}
      <section className="ap-section why-choose-about-section">
        <div
          className="ap-soft-bg"
          style={{ backgroundImage: `url(${bgPatternImg})` }}
        ></div>
        <div className="container ap-container">
          <div className="ap-header-center">
            <div className="ap-tag-badge">
              <Sparkles size={13} className="tag-sparkle" />
              <span>Key Advantages</span>
            </div>
            <h2 className="ap-section-heading">Why Choose Our Training?</h2>
          </div>

          <div className="ap-why-grid">
            {whyChooseItems.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className="ap-why-card">
                  <div className="ap-why-icon">
                    <Icon size={20} />
                  </div>
                  <h3 className="ap-why-title">{item.title}</h3>
                  <p className="ap-why-desc">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 05. Our Training Approach */}
      <section className="ap-section training-approach-section">
        <div
          className="ap-soft-bg"
          style={{ backgroundImage: `url(${bgPatternImg})` }}
        ></div>
        <div className="container ap-container">
          <div className="ap-header-center">
            <div className="ap-tag-badge">
              <Sparkles size={13} className="tag-sparkle" />
              <span>How We Teach</span>
            </div>
            <h2 className="ap-section-heading">Our Training Approach</h2>
          </div>

          <div className="ap-approach-grid">
            {approachSteps.map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.num} className="ap-approach-card">
                  <div className="ap-approach-top">
                    <span className="ap-step-num">STEP {step.num}</span>
                    <Icon size={18} className="ap-approach-icon" />
                  </div>
                  <h3 className="ap-approach-title">{step.title}</h3>
                  <p className="ap-approach-desc">{step.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 06. What Makes Our Training Different? */}
      <section className="ap-section different-training-section">
        <div
          className="ap-soft-bg"
          style={{ backgroundImage: `url(${bgPatternImg})` }}
        ></div>
        <div className="container ap-container">
          <div className="ap-diff-box">
            <div className="ap-diff-left">
              <div className="ap-tag-badge">
                <Sparkles size={13} className="tag-sparkle" />
                <span>The Aster Difference</span>
              </div>
              <h2 className="ap-section-heading left">
                What Makes Our Training Different?
              </h2>
              <p className="ap-body-text">
                Unlike generic theory-heavy courses, every module at Aster Academy is built around live corporate execution.
              </p>
            </div>
            <div className="ap-diff-list">
              {differentiators.map((text, idx) => (
                <div key={idx} className="ap-diff-item">
                  <CheckCircle2 size={18} className="ap-diff-check" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 07. Final CTA Section */}
      <section className="ap-section about-final-cta-section">
        <div
          className="ap-soft-bg"
          style={{ backgroundImage: `url(${bgPatternImg})` }}
        ></div>
        <div className="container ap-container">
          <div className="ap-final-cta-card">
            <h2 className="ap-cta-title">Ready to Launch Your HR &amp; Payroll Career?</h2>
            <p className="ap-cta-desc">
              Join our upcoming batch and get hands-on training with 100% placement support.
            </p>
            <a href="#contact" onClick={handleBookDemo} className="ap-cta-btn">
              <span className="ap-cta-badge">FREE DEMO</span>
              <span>Book Your Free Demo</span>
              <span className="ap-cta-bubble">
                <ArrowRight size={15} />
              </span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default AboutPage;
