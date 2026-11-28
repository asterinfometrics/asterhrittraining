import bgPatternImg from '../assets/images/Patterngrid.png';
import { Sparkles } from 'lucide-react';
import '../styles/SoftwareToolsMarquee.css';

const SapLogo = () => (
  <svg viewBox="0 0 48 24" width="28" height="16" aria-hidden="true">
    <path d="M0 0h48L36 24H0V0z" fill="#008FD3" />
    <text x="6" y="16" fill="#FFFFFF" fontSize="11" fontWeight="800" fontFamily="sans-serif">SAP</text>
  </svg>
);

const ExcelLogo = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
    <rect x="2" y="3" width="20" height="18" rx="2" fill="#185C37" />
    <rect x="11" y="3" width="11" height="18" rx="1" fill="#21A366" />
    <path d="M5.5 8l3 4-3 4h2.2l1.9-2.7L11.5 16h2.2l-3-4 3-4h-2.2L9.6 10.7 7.7 8H5.5z" fill="#FFFFFF" />
  </svg>
);

const KekaLogo = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="6" fill="#0EA5E9" />
    <path d="M8 6v12M8 12l6-5M10.5 11.5L15 18" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const ZohoLogo = () => (
  <svg viewBox="0 0 28 20" width="24" height="18" aria-hidden="true">
    <rect x="1" y="2" width="12" height="16" rx="3" fill="#0284C7" />
    <rect x="15" y="2" width="12" height="16" rx="3" fill="#10B981" />
    <text x="4.5" y="13.5" fill="#FFFFFF" fontSize="9" fontWeight="800" fontFamily="sans-serif">Z</text>
    <text x="18.5" y="13.5" fill="#FFFFFF" fontSize="9" fontWeight="800" fontFamily="sans-serif">P</text>
  </svg>
);

const GreytHrLogo = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
    <circle cx="12" cy="12" r="10" fill="#0C4A6E" />
    <text x="7.5" y="16" fill="#34D399" fontSize="13" fontWeight="800" fontFamily="sans-serif">g</text>
  </svg>
);

const EpfoLogo = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
    <path d="M12 2L4 5v6c0 5.2 3.4 9.9 8 11 4.6-1.1 8-5.8 8-11V5l-8-3z" fill="#0369A1" />
    <circle cx="12" cy="11" r="4" fill="#FFFFFF" />
    <circle cx="12" cy="11" r="2" fill="#10B981" />
  </svg>
);

const EsicLogo = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" fill="#059669" />
    <path d="M12 6v12M6 12h12" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
  </svg>
);

const TracesLogo = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
    <rect x="3" y="2" width="18" height="20" rx="3" fill="#0C4A6E" />
    <path d="M7 8h10M7 12h10M7 16h6" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const PowerBiLogo = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
    <rect x="4" y="12" width="4" height="9" rx="1" fill="#0284C7" />
    <rect x="10" y="7" width="4" height="14" rx="1" fill="#0EA5E9" />
    <rect x="16" y="3" width="4" height="18" rx="1" fill="#10B981" />
  </svg>
);

const toolsList = [
  { name: 'SAP HCM / HR', category: 'Enterprise ERP', Logo: SapLogo },
  { name: 'Advanced Excel', category: 'Payroll & MIS', Logo: ExcelLogo },
  { name: 'Keka HRMS', category: 'Cloud Payroll', Logo: KekaLogo },
  { name: 'Zoho People', category: 'HR Automation', Logo: ZohoLogo },
  { name: 'GreytHR', category: 'Payroll Suite', Logo: GreytHrLogo },
  { name: 'EPFO Unified Portal', category: 'PF & ECR Filing', Logo: EpfoLogo },
  { name: 'ESIC Portal', category: 'ESI Compliance', Logo: EsicLogo },
  { name: 'TRACES & Form 24Q', category: 'TDS & Form 16', Logo: TracesLogo },
  { name: 'Power BI', category: 'HR Analytics', Logo: PowerBiLogo }
];

const SoftwareToolsMarquee = () => {
  return (
    <section id="software-tools" className="tools-marquee-section">
      {/* Background Image Matching Site Theme */}
      <div
        className="tools-soft-bg"
        style={{ backgroundImage: `url(${bgPatternImg})` }}
      ></div>

      <div className="container tools-container">
        <div className="tools-header-row">
          <div className="tools-tag-badge">
            <Sparkles size={13} className="tag-sparkle" />
            <span>Industry-Standard Stack</span>
          </div>
          <h2 className="tools-display-heading">Software &amp; Tools</h2>
          <p className="tools-subheading">
            Gain hands-on practical experience with the leading HRMS platforms, statutory portals, and analytics tools used by top employers.
          </p>
        </div>
      </div>

      {/* Full-Width Smooth Infinite Marquee */}
      <div className="tools-marquee-viewport">
        <div className="tools-marquee-track">
          {[...toolsList, ...toolsList].map((tool, idx) => {
            const BrandLogo = tool.Logo;
            return (
              <div key={idx} className="tool-marquee-card">
                <div className="tool-icon-wrap">
                  <BrandLogo />
                </div>
                <div className="tool-text-wrap">
                  <span className="tool-name">{tool.name}</span>
                  <span className="tool-category">{tool.category}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default SoftwareToolsMarquee;
