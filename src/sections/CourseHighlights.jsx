import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Building2,
  Coins,
  UserCheck,
  Clock,
  ShieldAlert,
  Cpu,
  FileText,
  Database,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Sparkles,
  BookOpen
} from 'lucide-react';
import courseBgImg from '../assets/images/Patterngrid.png';
import payrollImg from '../assets/images/payroll.webp';
import hrManagementImg from '../assets/images/HRManagementTraining.png';
import aboutImg from '../assets/images/about.png';
import heroIllustrationImg from '../assets/images/hero-illustration.png';
import '../styles/Courses.css';
import payroll from '../assets/images/payroll.webp';
const coursesData = [
  {
    id: 1,
    title: 'Payroll Management Training',
    subtitle: 'Practical Training',
    mentorName: 'Payroll Management Training',
    mentorRole: 'Career Path: Payroll Executive, Payroll Analyst',
    description: 'Master end-to-end payroll operations, salary processing, statutory deductions, payslip generation, and payroll reporting.',
    image: payrollImg,
    tags: ['PF & ESI', 'Salary Processing', 'TDS', 'Payroll Reports', 'Excel'],
    highlights: ['Practical Training', 'Payroll Executive', 'Payroll Analyst'],
    icon: Building2
  },
  {
    id: 2,
    title: 'HR Management Training',
    subtitle: 'Practical Training',
    mentorName: 'HR Management Training',
    mentorRole: 'Career Path: HR Executive, HR Coordinator',
    description: 'Develop professional HR skills in recruitment, employee onboarding, workforce coordination, and employee management.',
    image: hrManagementImg,
    tags: ['Recruitment', 'Onboarding', 'HR Operations', 'Employee Engagement', 'Documentation'],
    highlights: ['Practical Training', 'HR Executive', 'HR Coordinator'],
    icon: UserCheck
  },
  {
    id: 3,
    title: 'SAP HR / HCM Training',
    subtitle: 'Practical Training',
    mentorName: 'SAP HR / HCM Training',
    mentorRole: 'Career Path: SAP HR Associate, HRIS Analyst',
    description: 'Gain knowledge of enterprise HR systems, employee data management, organizational structures, and HR process automation.',
    image: aboutImg,
    tags: ['SAP HCM', 'Personnel Administration', 'Organizational Management', 'Employee Data', 'HR Reporting'],
    highlights: ['Practical Training', 'SAP HR Associate', 'HRIS Analyst'],
    icon: Cpu
  },
  {
    id: 4,
    title: 'HR Analytics & Advanced Excel',
    subtitle: 'Practical Training',
    mentorName: 'HR Analytics & Advanced Excel',
    mentorRole: 'Career Path: HR Analyst, MIS Executive',
    description: 'Transform HR data into meaningful insights through advanced Excel techniques, workforce analytics, reporting, and dashboards.',
    image: heroIllustrationImg,
    tags: ['Advanced Excel', 'Pivot Tables', 'HR Reports', 'Data Analysis', 'Dashboards'],
    highlights: ['Practical Training', 'HR Analyst', 'MIS Executive'],
    icon: FileText
  },
  {
    id: 5,
    title: 'Statutory Compliance Training',
    subtitle: 'Practical Training',
    mentorName: 'Statutory Compliance Training',
    mentorRole: 'Career Path: Compliance Executive, HR Compliance Associate',
    description: 'Understand essential labour regulations, employee statutory benefits, compliance procedures, and HR documentation.',
    image: payrollImg,
    tags: ['PF', 'ESI', 'Professional Tax', 'Labour Laws', 'Compliance Documentation'],
    highlights: ['Practical Training', 'Compliance Executive', 'HR Compliance Associate'],
    icon: ShieldAlert
  },
  {
    id: 6,
    title: 'HRMS & HR Software Training',
    subtitle: 'Practical Training',
    mentorName: 'HRMS & HR Software Training',
    mentorRole: 'Career Path: HRMS Executive, HR Operations Associate',
    description: 'Learn to manage employee information, attendance, leave, payroll coordination, and HR activities using digital HR platforms.',
    image: hrManagementImg,
    tags: ['HRMS', 'Attendance Management', 'Leave Management', 'Employee Records', 'HR Automation'],
    highlights: ['Practical Training', 'HRMS Executive', 'HR Operations Associate'],
    icon: Database
  }
];

const CourseHighlights = () => {
  const [activeIndex, setActiveIndex] = useState(1); // Default active item 2 (Dilip style)

  const activeCourse = coursesData[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? coursesData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === coursesData.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="highlights" className="courses-section section-py">
      {/* Background Image Matching Hero Section with Transparent Overlay */}
      <div
        className="courses-soft-bg"
        style={{ backgroundImage: `url(${courseBgImg})` }}
      ></div>

      <div className="container courses-container">
        {/* Section Header with exact Hero Typography & Eyebrow Badge */}
        <div className="course-header-row">
          <div className="course-tag-badge">
            <Sparkles size={13} className="tag-sparkle" />
            <span>Career-Ready Courses</span>
          </div>
          <h2 className="course-display-heading">
            Industry-Standard Payroll &amp; HR Courses
          </h2>
          <p className="course-subheading">
            Explore our specialized training programs designed to build practical expertise in payroll operations, statutory compliance, SAP HCM, and HR analytics.
          </p>
        </div>

        {/* =================================================================
            MAIN SPLIT: Left Active Showcase | Right Carousel Cards Grid
            ================================================================= */}
        <div className="course-main-split">
          <div className="course-active-showcase">
            {/* Active Card Portrait Image */}
            <div className="active-portrait-wrap">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCourse.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="portrait-card-frame"
                >
                  <img
                    src={activeCourse.image}
                    alt={activeCourse.mentorName}
                    className="active-portrait-img"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Active Course Details (Right Side text with horizontal accent bar) */}
            <div className="active-detail-col">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCourse.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="active-detail-content"
                >
                  {/* Paragraph Description at top (Matching Reference) */}
                  <p className="active-lead-desc">
                    {activeCourse.description}
                  </p>

                  {/* Horizontal Accent Line (Matching Reference) */}
                  <div className="active-accent-divider"></div>

                  {/* Name & Specialization (Matching Reference) */}
                  <div className="active-mentor-block">
                    <h3 className="active-mentor-name">{activeCourse.mentorName}</h3>
                    <span className="active-mentor-role">{activeCourse.mentorRole}</span>
                  </div>

                  {/* Course Module Title & Highlights */}
                  <div className="active-module-meta">
                    <h4 className="active-module-title">
                      <span className="module-number">0{activeCourse.id}.</span> {activeCourse.title}
                    </h4>

                    <div className="active-highlights-tags">
                      {activeCourse.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="course-spec-pill">
                          <CheckCircle2 size={13} className="spec-check" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action CTA matching green button with arrow bubble */}
                  <div className="active-cta-row">
                    <a
                      href="#contact"
                      className="course-enroll-btn"
                      onClick={(e) => {
                        e.preventDefault();
                        const el = document.getElementById('contact');
                        if (el) el.scrollIntoView({ behavior: 'smooth' });
                      }}
                    >
                      <span className="btn-badge">SYLLABUS</span>
                      <span className="btn-label">Enroll In Course 0{activeCourse.id}</span>
                      <span className="btn-icon-bubble">
                        <ArrowRight size={15} />
                      </span>
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* =================================================================
            BOTTOM CAROUSEL THUMBNAIL ROW (Matching Reference Layout)
            Cards along bottom with active card highlighted and elevated
            ================================================================= */}
          <div className="course-carousel-container">
            <div className="carousel-nav-controls">
              <span className="carousel-indicator-text">
                Showing <strong>0{activeIndex + 1}</strong> of <strong>0{coursesData.length}</strong> Courses
              </span>
              <div className="nav-arrow-group">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="carousel-arrow-btn prev"
                  aria-label="Previous Course Module"
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="carousel-arrow-btn next"
                  aria-label="Next Course Module"
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>

            {/* Cards Row: Responsive across all 8 breakpoints */}
            <div className="course-cards-rail">
              {coursesData.map((course, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={course.id}
                    onClick={() => setActiveIndex(idx)}
                    className={`course-rail-card ${isActive ? 'card-active' : ''}`}
                  >
                    <div className="rail-card-image-wrap">
                      <img
                        src={course.image}
                        alt={course.mentorName}
                        className="rail-card-img"
                      />
                      <div className="rail-card-overlay"></div>
                      <span className="rail-module-badge">0{course.id}</span>
                    </div>

                    <div className="rail-card-info">
                      <h5 className="rail-mentor-name">{course.mentorName}</h5>
                      <p className="rail-mentor-role">{course.subtitle}</p>
                    </div>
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

export default CourseHighlights;
