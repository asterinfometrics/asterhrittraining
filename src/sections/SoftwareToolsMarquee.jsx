import {
  Cpu,
  FileSpreadsheet,
  Database,
  ShieldCheck,
  BarChart3,
  Globe,
  Building2,
  Calculator,
  Layers,
  Sparkles
} from 'lucide-react';
import bgPatternImg from '../assets/images/Patterngrid.png';
import '../styles/SoftwareToolsMarquee.css';

const toolsList = [
  { name: 'SAP HCM / HR', category: 'Enterprise ERP', icon: Cpu },
  { name: 'Advanced Excel', category: 'Payroll & MIS', icon: FileSpreadsheet },
  { name: 'Keka HRMS', category: 'Cloud Payroll', icon: Layers },
  { name: 'Zoho People', category: 'HR Automation', icon: Database },
  { name: 'GreytHR', category: 'Payroll Suite', icon: Building2 },
  { name: 'EPFO Unified Portal', category: 'PF & ECR Filing', icon: ShieldCheck },
  { name: 'ESIC Portal', category: 'ESI Compliance', icon: Globe },
  { name: 'TRACES & Form 24Q', category: 'TDS & Form 16', icon: Calculator },
  { name: 'Power BI', category: 'HR Analytics', icon: BarChart3 }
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
            const Icon = tool.icon;
            return (
              <div key={idx} className="tool-marquee-card">
                <div className="tool-icon-wrap">
                  <Icon size={18} />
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
