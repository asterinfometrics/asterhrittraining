import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Settings2,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  Building2,
  Zap,
  Target
} from 'lucide-react';
import trustBgImg from '../assets/images/Patterngrid.png';
import '../styles/TrustBanner.css';

// Corporate HR & Payroll systems taught in the course
const brands = [
  {
    id: 1,
    name: 'Keka HRMS',
    service: 'Automated Payroll & Tax Run',
    logo: Settings2,
    bgBadge: '#EFF6FF',
    iconColor: '#2563EB'
  },
  {
    id: 2,
    name: 'Darwinbox',
    service: 'Enterprise Statutory Filing',
    logo: BriefcaseBusiness,
    bgBadge: '#F0FDF4',
    iconColor: '#16A34A'
  },
  {
    id: 3,
    name: 'GreytHR',
    service: 'PF, ESI & Gratuity Engine',
    logo: ChartNoAxesCombined,
    bgBadge: '#FFF7ED',
    iconColor: '#EA580C'
  },
  {
    id: 4,
    name: 'SAP SuccessFactors',
    service: 'Core HR & Global Payroll',
    logo: Building2,
    bgBadge: '#F5F3FF',
    iconColor: '#7C3AED'
  },
  {
    id: 5,
    name: 'Zoho Payroll',
    service: 'Direct TDS & Form 16 Prep',
    logo: Zap,
    bgBadge: '#FEF2F2',
    iconColor: '#DC2626'
  },
  {
    id: 6,
    name: 'Workday HR',
    service: 'Attendance, Leaves & LOP Sync',
    logo: Target,
    bgBadge: '#ECFDF5',
    iconColor: '#059669'
  }
];

// Duplicate list for seamless infinite auto marquee
const infiniteBrands = [...brands, ...brands];

const TrustBanner = () => {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      const navOffset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section className="trust-banner-section">
      {/* Background Image Layer */}
      <div 
        className="trust-soft-bg" 
        style={{ backgroundImage: `url(${trustBgImg})` }}
      ></div>

      <div className="container trust-banner-container">
        {/* All 3 items in a single line (Card 1, Card 2, and Brand Marquee) */}
        <div className="trust-single-line-row">
          {/* Item 1: Launch your HR career */}
          <motion.div
            whileHover={{ y: -3 }}
            className="action-card card-white"
          >
            <div className="action-card-header">
              <span className="card-kicker">NEW TO PAYROLL?</span>
              <span className="card-badge-pill">#CareerLaunch</span>
            </div>
            <h3 className="action-card-title">Launch your HR career</h3>
            <button
              onClick={() => scrollTo('contact')}
              className="action-card-link"
            >
              <span>Apply for Demo</span>
              <ArrowRight size={15} />
            </button>
          </motion.div>

          {/* Item 2: Master 100% compliance */}
          <motion.div
            whileHover={{ y: -3 }}
            className="action-card card-active-warm"
          >
            <div className="action-card-header">
              <span className="card-kicker warm-kicker">WORKING PROFESSIONAL?</span>
            </div>
            <h3 className="action-card-title">Master 100% compliance</h3>
            <button
              onClick={() => scrollTo('curriculum')}
              className="action-card-link"
            >
              <span>Explore Course Modules</span>
              <ArrowRight size={15} />
            </button>
          </motion.div>

          {/* Item 3: Auto-moving Brand Marquee */}
          <div className="brands-showcase-panel">
            <div className="brands-panel-header">
              <span className="brands-panel-label">
                Industry HRMS Platforms
              </span>
            </div>

            <div className="brands-slider-viewport">
              <div className="brands-slider-track brands-auto-marquee">
                {infiniteBrands.map((brand, idx) => {
                  const BrandIcon = brand.logo;
                  return (
                    <div
                      key={`${brand.id}-${idx}`}
                      className="brand-item-card"
                    >
                      <div
                        className="brand-logo-circle"
                        style={{ backgroundColor: brand.bgBadge }}
                      >
                        <BrandIcon
                          size={18}
                          color={brand.iconColor}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </div>

                      <div className="brand-info">
                        <strong className="brand-name">{brand.name}</strong>
                        <span className="brand-service">
                          <Check
                            size={11}
                            className="service-check-icon"
                            strokeWidth={3}
                          />
                          {brand.service}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustBanner;
