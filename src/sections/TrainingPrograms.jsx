import { motion } from 'framer-motion';
import {
  ClipboardCheck,
  Laptop,
  FileSpreadsheet,
  Award,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import bgPatternImg from '../assets/images/Patterngrid.png';
import '../styles/TrainingPrograms.css';

const stepsData = [
  {
    id: 1,
    stepNumber: '01',
    title: 'Enroll & Career Mapping',
    description:
      'Book a free demo, choose Online Live or Classroom mode, and get a structured roadmap tailored to your career goals.',
    highlight: 'Personalized Batch & Roadmap',
    icon: ClipboardCheck
  },
  {
    id: 2,
    stepNumber: '02',
    title: 'Hands-On Software Labs',
    description:
      'Train directly on cloud HRMS platforms, SAP HCM, and advanced Excel to master salary runs and statutory portals.',
    highlight: 'Live Cloud HRMS Access',
    icon: Laptop
  },
  {
    id: 3,
    stepNumber: '03',
    title: 'Real-World Payroll Projects',
    description:
      'Execute end-to-end monthly payrolls, PF/ESI/TDS filings, Form 16 generation, and compliance audits on real case studies.',
    highlight: '100% Practical Case Studies',
    icon: FileSpreadsheet
  },
  {
    id: 4,
    stepNumber: '04',
    title: 'Certification & Placement',
    description:
      'Graduate with an industry-recognized certificate, mock HR interviews, resume building, and dedicated job placement support.',
    highlight: 'Direct Interview Referrals',
    icon: Award
  }
];

const TrainingPrograms = () => {
  const scrollToContact = (e) => {
    e.preventDefault();
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="how-it-works" className="programs-section">
      {/* Background Image Matching Hero & Courses Section */}
      <div
        className="programs-soft-bg"
        style={{ backgroundImage: `url(${bgPatternImg})` }}
      ></div>

      <div className="container programs-container">
        {/* Section Header */}
        <div className="programs-header-row">
          <div className="programs-tag-badge">
            <Sparkles size={13} className="tag-sparkle" />
            <span>Simple 4-Step Process</span>
          </div>
          <h2 className="programs-display-heading">How It Works</h2>
          <p className="programs-subheading">
            From enrollment to placement, follow a clear, hands-on learning journey built for real-world HR &amp; Payroll careers.
          </p>
        </div>

        {/* 4-Step Connected Process Flow */}
        <div className="hiw-steps-wrapper">
          <div className="hiw-connector-line" aria-hidden="true"></div>

          <div className="hiw-steps-grid">
            {stepsData.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="hiw-step-card"
                >
                  <div className="hiw-card-header">
                    <div className="hiw-icon-circle">
                      <Icon size={20} />
                    </div>
                    <span className="hiw-step-number">STEP {step.stepNumber}</span>
                  </div>

                  <h3 className="hiw-step-title">{step.title}</h3>
                  <p className="hiw-step-desc">{step.description}</p>

                  <div className="hiw-step-pill">
                    <span className="hiw-pill-dot"></span>
                    <span>{step.highlight}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Centered CTA */}
        <div className="hiw-bottom-cta">
          <a
            href="#contact"
            onClick={scrollToContact}
            className="hiw-cta-btn"
          >
            <span className="hiw-btn-badge">START NOW</span>
            <span className="hiw-btn-label">Book Your Free Demo</span>
            <span className="hiw-btn-bubble">
              <ArrowRight size={15} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default TrainingPrograms;
