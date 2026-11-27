import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  Mail,
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import bgPatternImg from '../assets/images/Patterngrid.png';
import '../styles/Contact.css';

const coursesList = [
  '01. Payroll Management Training',
  '02. HR Management Training',
  '03. SAP HR / HCM Training',
  '04. HR Analytics & Advanced Excel',
  '05. Statutory Compliance Training',
  '06. HRMS & HR Software Training'
];

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    course: coursesList[0],
    message: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 3) {
      newErrors.fullName = 'Please enter your full name (min 3 chars)';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    const phoneRegex = /^[0-9+\-\s()]{7,15}$/;
    if (!formData.phone.trim() || !phoneRegex.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      course: coursesList[0],
      message: ''
    });
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <section id="contact" className="contact-section">
      {/* Background Image Matching Site Theme */}
      <div
        className="contact-soft-bg"
        style={{ backgroundImage: `url(${bgPatternImg})` }}
      ></div>

      <div className="container contact-container">
        <div className="contact-header-row">
          <div className="contact-tag-badge">
            <Sparkles size={13} className="tag-sparkle" />
            <span>Take The Next Step</span>
          </div>
          <h2 className="contact-display-heading">
            Book Your Free Demo &amp; Career Counseling
          </h2>
          <p className="contact-subheading">
            Get instant syllabus details, batch schedules, and personalized guidance from our HR &amp; Payroll mentors.
          </p>
        </div>

        <div className="contact-grid">
          {/* Left: Clean Frosted Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4 }}
            className="contact-form-card"
          >
            {isSubmitted ? (
              <div className="submission-success-banner">
                <div className="success-icon-wrap">
                  <CheckCircle2 size={44} />
                </div>
                <h4>Enquiry Submitted Successfully!</h4>
                <p>
                  Thank you, <strong>{formData.fullName}</strong>. Our Academic Advisor will reach out shortly with the syllabus and demo schedule for <strong>{formData.course}</strong>.
                </p>
                <button type="button" onClick={handleReset} className="contact-reset-btn">
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form" noValidate>
                <div className="form-row-2col">
                  <div className="form-field">
                    <label htmlFor="fullName">Full Name *</label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      placeholder="e.g. Ananya Krishnan"
                      value={formData.fullName}
                      onChange={handleChange}
                      className={errors.fullName ? 'input-error' : ''}
                    />
                    {errors.fullName && (
                      <span className="error-text">
                        <AlertCircle size={12} /> {errors.fullName}
                      </span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="phone">Phone Number *</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="e.g. +91 98765 43210"
                      value={formData.phone}
                      onChange={handleChange}
                      className={errors.phone ? 'input-error' : ''}
                    />
                    {errors.phone && (
                      <span className="error-text">
                        <AlertCircle size={12} /> {errors.phone}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-row-2col">
                  <div className="form-field">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="e.g. ananya@email.com"
                      value={formData.email}
                      onChange={handleChange}
                      className={errors.email ? 'input-error' : ''}
                    />
                    {errors.email && (
                      <span className="error-text">
                        <AlertCircle size={12} /> {errors.email}
                      </span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="course">Select Course *</label>
                    <select
                      id="course"
                      name="course"
                      value={formData.course}
                      onChange={handleChange}
                    >
                      {coursesList.map((c, i) => (
                        <option key={i} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="message">Message (Optional)</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="3"
                    placeholder="Share your preferred batch timing (Weekday / Weekend) or any questions..."
                    value={formData.message}
                    onChange={handleChange}
                  ></textarea>
                </div>

                <button type="submit" className="contact-submit-capsule">
                  <span className="submit-badge">FREE DEMO</span>
                  <span className="submit-label">Send Enquiry &amp; Get Syllabus</span>
                  <span className="submit-bubble">
                    <Send size={14} />
                  </span>
                </button>
              </form>
            )}
          </motion.div>

          {/* Right: Corporate Blue Info Panel */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="contact-info-panel"
          >
            <div className="info-panel-badge">
              <ShieldCheck size={14} />
              <span>100% Free Career Counseling</span>
            </div>

            <h3 className="info-panel-title">Direct Admissions Desk</h3>
            <p className="info-panel-desc">
              Speak with our team for instant batch availability, fee structure, and corporate group training.
            </p>

            <div className="info-items-list">
              <div className="info-item-row">
                <div className="info-icon-box">
                  <Phone size={18} />
                </div>
                <div>
                  <span className="info-label">Call / WhatsApp</span>
                  <strong className="info-value">+91 98765 43210</strong>
                </div>
              </div>

              <div className="info-item-row">
                <div className="info-icon-box">
                  <Mail size={18} />
                </div>
                <div>
                  <span className="info-label">Email Us</span>
                  <strong className="info-value">admissions@asterit.in</strong>
                </div>
              </div>

              <div className="info-item-row">
                <div className="info-icon-box">
                  <Clock size={18} />
                </div>
                <div>
                  <span className="info-label">Batch Timings</span>
                  <strong className="info-value">Mon – Sat • 9:00 AM – 7:00 PM</strong>
                </div>
              </div>

              <div className="info-item-row">
                <div className="info-icon-box">
                  <MapPin size={18} />
                </div>
                <div>
                  <span className="info-label">Training Modes</span>
                  <strong className="info-value">Online Live &amp; Classroom Labs</strong>
                </div>
              </div>
            </div>

            <div className="info-panel-footer">
              <span>Instant Syllabus PDF &amp; Demo Link</span>
              <ArrowRight size={15} className="footer-arrow" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
