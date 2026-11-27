import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  Sparkles,
  AlertCircle,
  CheckCircle2,
  Lock,
  Send,
  Zap,
  Clock,
  Award
} from 'lucide-react';
import heroBgImg from '../assets/images/Patterngrid.png';
import '../styles/Hero.css';

const serviceOptions = [
  'Payroll IT Training (Full Course)',
  'Statutory Compliance & Labor Laws (PF, ESI, TDS)',
  'HRMS Software & Payroll Automation',
  'Advanced Excel & MIS Reporting',
  'Corporate Executive Batch'
];

const Hero = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    learningMode: 'online', // 'online' | 'offline' toggle
    agreeTerms: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'Min 3 chars';
    }

    // Phone validation
    const phoneRegex = /^[0-9+\-\s()]{7,15}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required';
    } else if (!phoneRegex.test(formData.phone.trim())) {
      newErrors.phone = 'Invalid phone';
    }

    // Looking service for validation
    if (!formData.service) {
      newErrors.service = 'Please select a course';
    }

    // Terms checkbox validation
    if (!formData.agreeTerms) {
      newErrors.agreeTerms = 'Please accept terms';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleModeToggle = (mode) => {
    setFormData(prev => ({ ...prev, learningMode: mode }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    // Simulate API submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 700);
  };

  const handleReset = () => {
    setFormData({
      name: '',
      phone: '',
      service: '',
      learningMode: 'online',
      agreeTerms: false
    });
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <section id="home" className="hero-section">
      {/* Background Image with Clear Visibility */}
      <div
        className="hero-soft-bg"
        style={{ backgroundImage: `url(${heroBgImg})` }}
      ></div>

      <div className="container hero-container">
        <div className="hero-main-split">
          {/* =========================================================
              LEFT COLUMN: Editorial Content & Surrounding Floating Cards
              Top 2 Cards -> Centered Tag & H1 -> Bottom 2 Cards
              ========================================================= */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="hero-left-col"
          >
            {/* TOP 2 FLOATING CARDS (Refined Corporate Payroll Micro-Cards) */}
            <div className="hero-floating-row top-row">
              {/* Card 1: Live Payroll Run Status */}
              <motion.div
                initial={{ opacity: 0, y: -15 }}
                animate={{
                  opacity: 1,
                  y: [0, -6, 0]
                }}
                transition={{
                  opacity: { duration: 0.6, delay: 0.1 },
                  y: { duration: 4.2, repeat: Infinity, ease: "easeInOut" }
                }}
                whileHover={{ scale: 1.04, y: -3 }}
                className="onfolk-chip payroll-complete-chip"
              >
                <div className="onfolk-check-circle">
                  <CheckCircle2 size={16} className="onfolk-check-svg" />
                </div>
                <div className="payroll-chip-text">
                  <strong className="onfolk-chip-title">Payroll Processed</strong>
                  <span className="onfolk-chip-sub">100% Error-Free &bull; ₹48.5L</span>
                </div>
                <div className="onfolk-sk-lines">
                  <span className="sk-line line-1"></span>
                  <span className="sk-line line-2"></span>
                </div>
              </motion.div>

              {/* Card 2: Certified Payroll Lead Profile */}
              <motion.div
                initial={{ opacity: 0, y: -15 }}
                animate={{
                  opacity: 1,
                  y: [0, -7, 0]
                }}
                transition={{
                  opacity: { duration: 0.6, delay: 0.25 },
                  y: { duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.4 }
                }}
                whileHover={{ scale: 1.04, y: -3 }}
                className="onfolk-user-chip"
              >
                <div className="onfolk-avatar">
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=120&q=80"
                    alt="Corporate Payroll Specialist"
                    className="avatar-img"
                  />
                  <span className="avatar-status-dot"></span>
                </div>
                <div className="onfolk-user-info">
                  <span className="user-name">Alisha Charles</span>
                  <span className="user-role">Lead Corporate Payroll</span>
                </div>
              </motion.div>
            </div>

            {/* CENTER: Tag Badge, Animated Heading, Paragraph & Dual CTAs */}
            <div className="hero-center-headline">
              <motion.div
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="hero-tag-badge"
              >
                <Sparkles size={13} className="tag-sparkle" />
                <span>Enterprise HR &amp; Payroll IT Certification</span>
              </motion.div>

              <motion.h1
                className="hero-display-heading"
              >
                <span className="heading-text-shimmer">Master Payroll &amp; HR</span><br />
                <span className="heading-subline">that fits your career.</span>
              </motion.h1>

              {/* Concise Editorial Subheading Paragraph */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="hero-subheading"
              >
                Practical corporate training, live multi-software HRMS simulations, statutory compliance mastery, and direct placement support.
              </motion.p>

              {/* Dual Onfolk Action Buttons with Reference Capsule & Icon-Bubble Design */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="hero-cta-button-group"
              >
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('contact');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hero-btn-dark hero-btn-capsule"
                >
                  <span className="btn-capsule-badge">DEMO</span>
                  <span className="btn-text">Book Free Session</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('curriculum');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="hero-btn-soft hero-btn-outlined"
                >
                  <span className="chevron-bracket">&laquo;</span>
                  <span className="btn-text">Explore Syllabus</span>
                  <span className="chevron-bracket">&raquo;</span>
                </button>
              </motion.div>

              {/* Micro Trust Guarantee Note */}
              <div className="hero-trust-micro-note">
                <span>100% Placement Support</span>
                <span className="note-dot">&bull;</span>
                <span>Live Software Access</span>
                <span className="note-dot">&bull;</span>
                <span>ISO &amp; IT Certified</span>
              </div>
            </div>

            {/* BOTTOM 2 FLOATING CARDS (Statutory & Software Chips) */}
            <div className="hero-floating-row bottom-row">
              {/* Card 3: Statutory Tax & Salary Filing */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{
                  opacity: 1,
                  y: [0, 6, 0]
                }}
                transition={{
                  opacity: { duration: 0.6, delay: 0.35 },
                  y: { duration: 4.4, repeat: Infinity, ease: "easeInOut", delay: 0.7 }
                }}
                whileHover={{ scale: 1.04, y: 3 }}
                className="onfolk-chip timeoff-chip"
              >
                <div className="timeoff-header">
                  <div className="timeoff-icon-pin">
                    <Zap size={13} className="timeoff-zap" />
                  </div>
                  <div className="timeoff-title-wrap">
                    <strong className="timeoff-title">Form 16 &amp; TDS Filing</strong>
                    <span className="timeoff-sub">Q4 Compliance Ready</span>
                  </div>
                </div>
                <button type="button" className="onfolk-approve-btn">
                  Verified &bull; Auto Run
                </button>
              </motion.div>

              {/* Card 4: 100% Compliant badge */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{
                  opacity: 1,
                  y: [0, 7, 0]
                }}
                transition={{
                  opacity: { duration: 0.6, delay: 0.45 },
                  y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.1 }
                }}
                whileHover={{ scale: 1.04, y: 3 }}
                className="onfolk-chip compliance-chip"
              >
                <div className="comp-left">
                  <div className="comp-shield-circle">
                    <ShieldCheck size={16} />
                  </div>
                  <div className="comp-text">
                    <strong>100% Compliant</strong>
                    <span>PF, ESI, PT &amp; TDS</span>
                  </div>
                </div>
                <span className="comp-pill-status">Verified</span>
              </motion.div>
            </div>
          </motion.div>

          {/* =========================================================
              RIGHT COLUMN: Compact, Streamlined Form Card (Reduced Height)
              ========================================================= */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="hero-right-col"
          >
            <div className="hero-form-card compact-card">
              <div className="form-card-top compact-header">
                <div className="form-header-badge mini-badge">
                  <span className="live-dot"></span> Admissions Open
                </div>
                <h3 className="form-card-title compact-title">Book a Free Demo Session</h3>
                <p className="form-card-sub compact-sub">
                  Get instant course curriculum, fees, and batch schedule.
                </p>
              </div>

              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="hero-form-success compact-success"
                  >
                    <div className="success-icon-circle">
                      <CheckCircle2 size={36} />
                    </div>
                    <h4>Enquiry Submitted!</h4>
                    <p>
                      Thank you, <strong>{formData.name}</strong>. Our counselor will contact you at <strong>{formData.phone}</strong> for <em>{formData.learningMode.toUpperCase()}</em> training.
                    </p>
                    <button onClick={handleReset} className="reset-form-btn">
                      Submit Another Enquiry
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="hero-form-body compact-body">
                    {/* Compact 2-column row: Name & Phone side by side */}
                    <div className="hero-form-row">
                      {/* Full Name */}
                      <div className="hero-field-group">
                        <label htmlFor="name" className="hero-field-label">
                          Full Name <span className="req">*</span>
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="e.g. John Doe"
                          className={`hero-input ${errors.name ? 'input-error' : ''}`}
                          disabled={isSubmitting}
                        />
                        {errors.name && (
                          <span className="field-error-msg">
                            <AlertCircle size={12} /> {errors.name}
                          </span>
                        )}
                      </div>

                      {/* Phone Number */}
                      <div className="hero-field-group">
                        <label htmlFor="phone" className="hero-field-label">
                          Phone Number <span className="req">*</span>
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="e.g. 9876543210"
                          className={`hero-input ${errors.phone ? 'input-error' : ''}`}
                          disabled={isSubmitting}
                        />
                        {errors.phone && (
                          <span className="field-error-msg">
                            <AlertCircle size={12} /> {errors.phone}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Looking Service For (Select) */}
                    <div className="hero-field-group">
                      <label htmlFor="service" className="hero-field-label">
                        Looking Service For <span className="req">*</span>
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className={`hero-select ${errors.service ? 'input-error' : ''}`}
                        disabled={isSubmitting}
                      >
                        <option value="">-- Select Required Course / Service --</option>
                        {serviceOptions.map((opt, i) => (
                          <option key={i} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <span className="field-error-msg">
                          <AlertCircle size={12} /> {errors.service}
                        </span>
                      )}
                    </div>

                    {/* Online / Offline Mode Toggle */}
                    <div className="hero-field-group">
                      <label className="hero-field-label">
                        Learning Mode <span className="req">*</span>
                      </label>
                      <div className="mode-toggle-switch compact-toggle">
                        <button
                          type="button"
                          className={`toggle-option ${formData.learningMode === 'online' ? 'active' : ''}`}
                          onClick={() => handleModeToggle('online')}
                        >
                          <span className="toggle-bullet"></span> Online Live
                        </button>
                        <button
                          type="button"
                          className={`toggle-option ${formData.learningMode === 'offline' ? 'active' : ''}`}
                          onClick={() => handleModeToggle('offline')}
                        >
                          <span className="toggle-bullet"></span> Offline Classroom
                        </button>
                      </div>
                    </div>

                    {/* Terms Checkbox */}
                    <div className="hero-checkbox-group">
                      <label className="checkbox-container">
                        <input
                          type="checkbox"
                          name="agreeTerms"
                          checked={formData.agreeTerms}
                          onChange={handleChange}
                          disabled={isSubmitting}
                        />
                        <span className="custom-checkmark"></span>
                        <span className="checkbox-label-text">
                          I agree to receive course syllabus, fee structure & updates. <span className="req">*</span>
                        </span>
                      </label>
                      {errors.agreeTerms && (
                        <span className="field-error-msg">
                          <AlertCircle size={12} /> {errors.agreeTerms}
                        </span>
                      )}
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="hero-submit-btn compact-btn"
                    >
                      {isSubmitting ? (
                        <span>Submitting...</span>
                      ) : (
                        <>
                          <span>Submit & Get Syllabus</span>
                          <Send size={15} className="btn-send-icon" />
                        </>
                      )}
                    </button>

                    <div className="form-privacy-note compact-privacy">
                      <Lock size={11} />
                      <span>100% confidential. No spam guaranteed.</span>
                    </div>
                  </form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
