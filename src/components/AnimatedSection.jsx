import { motion } from 'framer-motion';

const AnimatedSection = ({
  children,
  className = '',
  id = '',
  delay = 0,
  duration = 0.6,
  yOffset = 30
}) => {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.section>
  );
};

export default AnimatedSection;
