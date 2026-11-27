import { motion } from 'framer-motion';
import { CheckCircle2, ArrowRight } from 'lucide-react';

const CourseCard = ({
  icon: Icon,
  title,
  description,
  tags = [],
  highlight = false,
  index = 0
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6, transition: { duration: 0.25 } }}
      className={`course-card ${highlight ? 'featured' : ''}`}
    >
      <div className="card-top">
        <div className="icon-wrapper">
          {Icon && <Icon className="card-icon" size={26} />}
        </div>
        <span className="card-index">0{index + 1}</span>
      </div>

      <h3 className="card-title">{title}</h3>
      <p className="card-description">{description}</p>

      {tags.length > 0 && (
        <div className="card-tags">
          {tags.map((tag, i) => (
            <span key={i} className="mini-tag">
              <CheckCircle2 size={12} className="tag-check" />
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="card-footer-link">
        <span>Explore Module</span>
        <ArrowRight size={15} className="arrow-icon" />
      </div>
    </motion.div>
  );
};

export default CourseCard;
