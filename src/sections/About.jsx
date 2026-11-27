// import { motion } from 'framer-motion';
// import {
//   ArrowRight,
//   Sparkles,
//   CheckCircle2,
//   ShieldCheck,
//   Zap
// } from 'lucide-react';
// import aboutImg from '../assets/images/about.png';
// import '../styles/About.css';

// const keyPoints = [
//   {
//     title: 'Practical Learning',
//     description: 'Hands-on practice with real enterprise timesheets and live salary calculations.'
//   },
//   {
//     title: 'Industry-Oriented Concepts',
//     description: 'Master statutory laws, labor codes, CTC breakups, and compliance standards.'
//   },
//   {
//     title: 'Payroll Software Knowledge',
//     description: 'Direct training on modern cloud HRMS and automated payroll platforms.'
//   },
//   {
//     title: 'Real-Time Scenarios',
//     description: 'Simulate full calendar-month payouts, leave deductions, and exit settlements.'
//   },
// ];

// const About = () => {
//   const scrollTo = (id) => {
//     const el = document.getElementById(id);
//     if (el) {
//       const navOffset = 80;
//       const elementPosition = el.getBoundingClientRect().top;
//       const offsetPosition = elementPosition + window.pageYOffset - navOffset;
//       window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
//     }
//   };

//   return (
//     <section id="about" className="about-section">
//       <div className="about-soft-bg"></div>

//       <div className="container about-container">
//         <div className="about-simple-grid">
//           {/* =========================================================
//               LEFT SIDE: Image Showcase with Floating Micro Cards
//               ========================================================= */}
//           <motion.div
//             initial={{ opacity: 0, x: -25 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true, margin: '-50px' }}
//             transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
//             className="about-left-image-col"
//           >
//             <div className="about-image-wrapper">
//               {/* Floating Top Badge */}
//               <motion.div
//                 animate={{ y: [-4, 4, -4] }}
//                 transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
//                 className="about-float-chip chip-top"
//               >
//                 <div className="chip-icon teal-bg">
//                   <ShieldCheck size={16} />
//                 </div>
//                 <div>
//                   <strong>100% Compliant</strong>
//                   <span>PF, ESI & TDS Ready</span>
//                 </div>
//               </motion.div>

//               {/* Floating Bottom Badge */}
//               <motion.div
//                 animate={{ y: [4, -4, 4] }}
//                 transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
//                 className="about-float-chip chip-bottom"
//               >
//                 <div className="chip-icon purple-bg">
//                   <Zap size={16} />
//                 </div>
//                 <div>
//                   <strong>Live HRMS Labs</strong>
//                   <span>Practical Scenarios</span>
//                 </div>
//               </motion.div>

//               {/* Clean Main Image */}
//               <div className="about-photo-card">
//                 <img
//                   src={aboutImg}
//                   alt="Payroll and HR training specialist reviewing salary calculations"
//                   className="about-photo"
//                   loading="eager"
//                 />
//               </div>
//             </div>
//           </motion.div>

//           {/* =========================================================
//               RIGHT SIDE: Concise Content Matching Hero Style
//               ========================================================= */}
//           <motion.div
//             initial={{ opacity: 0, x: 25 }}
//             whileInView={{ opacity: 1, x: 0 }}
//             viewport={{ once: true, margin: '-50px' }}
//             transition={{ duration: 0.65, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
//             className="about-right-content-col"
//           >
//             {/* Pill Tag */}
//             <div className="about-tag-badge">
//               <Sparkles size={14} className="tag-sparkle" />
//               <span>About The Course</span>
//             </div>

//             {/* Editorial Title */}
//             <h2 className="about-display-heading">
//               Learn Payroll.
//               Build Your Career.
//             </h2>

//             {/* Brief description */}
//             <p className="about-lead-text">
//               Master payroll skills and modern software with practical, industry-focused training.
//             </p>

//             {/* Concise Bullet Points */}
//             <div className="about-points-list">
//               {keyPoints.map((point, idx) => (
//                 <div key={idx} className="about-point-item">
//                   <div className="point-icon-wrap">
//                     <CheckCircle2 size={18} className="point-check" />
//                   </div>
//                   <div className="point-text">
//                     <strong>{point.title}</strong>
//                     <span>{point.description}</span>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* Action Buttons matching Onfolk Hero */}
//             <div className="about-action-buttons">
//               <button
//                 onClick={() => scrollTo('curriculum')}
//                 className="onfolk-btn-black"
//               >
//                 <span>Explore Curriculum</span>
//                 <ArrowRight size={16} className="btn-arrow" />
//               </button>

//               <button
//                 onClick={() => scrollTo('contact')}
//                 className="onfolk-btn-ghost"
//               >
//                 <span>Enroll Now</span>
//               </button>
//             </div>
//           </motion.div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default About;
