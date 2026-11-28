import { Building2, CheckCircle2 } from 'lucide-react';
import bgPatternImg from '../assets/images/Patterngrid.png';
import aboutImg from '../assets/images/about.png';
import '../styles/WhoWeAre.css';

const WhoWeAre = () => {
  return (
    <section id="who-we-are" className="who-we-are-section">
      <div
        className="who-we-are-bg"
        style={{ backgroundImage: `url(${bgPatternImg})` }}
      ></div>
      <div className="container who-we-are-container">
        <div className="who-we-are-grid">
          <div className="who-we-are-image-wrap">
            <img
              src={aboutImg}
              alt="Aster Academy HR & Payroll Training"
              className="who-we-are-img"
            />
          </div>
          <div className="who-we-are-content">
            <div className="who-we-are-badge">
              <Building2 size={13} className="who-badge-icon" />
              <span>Who We Are</span>
            </div>
            <h2 className="who-we-are-heading">
              Industry-Led HR &amp; Payroll Training Institute
            </h2>
            <p className="who-we-are-text">
              Aster Academy is a specialized career training institute dedicated to building job-ready Payroll Executives, HR Generalists, SAP HCM Associates, and Compliance Specialists.
            </p>
            <p className="who-we-are-text">
              Founded by veteran corporate HR and payroll leaders, our curriculum is designed around the exact software tools, statutory portals, and Excel workflows used by modern enterprises.
            </p>
            <div className="who-we-are-checks">
              <div className="who-check-row">
                <CheckCircle2 size={16} className="who-check-icon" />
                <span>ISO-Aligned &amp; Industry-Recognized Certification</span>
              </div>
              <div className="who-check-row">
                <CheckCircle2 size={16} className="who-check-icon" />
                <span>Online Live Interactive &amp; Classroom Lab Batches</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
