import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownRight, MessageSquare, Sparkles, ArrowRight } from 'lucide-react';
import bgPatternImg from '../assets/images/Patterngrid.png';
import '../styles/FAQ.css';

const faqData = [
  {
    id: 1,
    question: 'What is payroll training?',
    answer:
      'Payroll training is a specialized program teaching end-to-end salary calculations, attendance management, corporate CTC structuring, statutory compliances (PF, ESI, PT, TDS), and cloud HRMS automation.'
  },
  {
    id: 2,
    question: 'Is this course suitable for beginners?',
    answer:
      'Yes, absolutely. The curriculum starts from the fundamentals and advances step-by-step to software simulations and compliance handling—no prior HR or finance background required.'
  },
  {
    id: 3,
    question: 'Do I need programming knowledge?',
    answer:
      'No coding is required. You will master operational HRMS platforms, SAP HCM, and advanced Excel (VLOOKUP, XLOOKUP, Pivot Tables, and reconciliation) without writing code.'
  },
  {
    id: 4,
    question: 'What topics are covered in the curriculum?',
    answer:
      'The program covers Payroll Fundamentals, CTC & Gross-to-Net Design, PF/ESI/PT/TDS Compliance, Form 16 & 24Q Filing, SAP HCM, HR Analytics, and Enterprise HRMS Software.'
  },
  {
    id: 5,
    question: 'Will practical training be provided?',
    answer:
      'Yes! You will work on authentic monthly payroll sheets, biometric attendance logs, mock statutory portal filings, and end-of-month salary reconciliation simulating real corporate workflows.'
  },
  {
    id: 6,
    question: 'What career opportunities are available?',
    answer:
      'Graduates qualify for roles such as Payroll Executive, Payroll Analyst, HR Coordinator, SAP HR Associate, Compliance Executive, and HRIS Analyst across IT, corporate, and manufacturing sectors.'
  }
];

const FAQ = () => {
  const [openId, setOpenId] = useState(1);

  const toggleAccordion = (id) => {
    setOpenId(openId === id ? null : id);
  };

  const scrollToContact = (e) => {
    e.preventDefault();
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="faq" className="faq-section">
      {/* Background Image Matching Site Theme */}
      <div
        className="faq-soft-bg"
        style={{ backgroundImage: `url(${bgPatternImg})` }}
      ></div>

      <div className="container faq-container">
        <div className="faq-split-layout">
          {/* Left Column: Editorial Header & Advisor CTA */}
          <div className="faq-left-col">
            <div className="faq-tag-badge">
              <Sparkles size={13} className="tag-sparkle" />
              <span>Clarifications &amp; Insights</span>
            </div>
            <h2 className="faq-display-heading">Frequently Asked Questions</h2>
            <p className="faq-subheading">
              Everything you need to know about the curriculum, prerequisites, hands-on lab sessions, and career outcomes.
            </p>

            <div className="faq-advisor-box">
              <div className="advisor-box-top">
                <div className="advisor-icon-wrap">
                  <MessageSquare size={18} />
                </div>
                <div>
                  <strong>Still have questions?</strong>
                  <span>Talk to our Academic Advisor</span>
                </div>
              </div>
              <a href="#contact" onClick={scrollToContact} className="faq-advisor-btn">
                <span>Ask an Advisor</span>
                <span className="faq-cta-bubble">
                  <ArrowRight size={14} />
                </span>
              </a>
            </div>
          </div>

          {/* Right Column: Minimalist Hairline Accordion */}
          <div className="faq-right-col">
            <div className="faq-hairline-list">
              {faqData.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div key={faq.id} className={`faq-hairline-item ${isOpen ? 'active' : ''}`}>
                    <button
                      type="button"
                      className="faq-question-btn"
                      onClick={() => toggleAccordion(faq.id)}
                      aria-expanded={isOpen}
                    >
                      <span className="faq-q-text">{faq.question}</span>
                      <span className={`faq-toggle-icon ${isOpen ? 'is-open' : ''}`}>
                        <ArrowDownRight size={16} />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="content"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25, ease: 'easeInOut' }}
                          className="faq-answer-collapse"
                        >
                          <div className="faq-answer-body">
                            <p>{faq.answer}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
