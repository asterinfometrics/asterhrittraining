import { motion } from 'framer-motion';

const Button = ({
  children,
  variant = 'primary', // 'primary' | 'secondary' | 'outline' | 'accent' | 'ghost' | 'pill-badge'
  size = 'md', // 'sm' | 'md' | 'lg'
  onClick,
  href,
  className = '',
  type = 'button',
  icon: Icon,
  iconPosition = 'right',
  badgeText, // Optional pill badge text on one side (matches image reference)
  fullWidth = false,
  ...props
}) => {
  const baseClasses = `btn btn-${variant} btn-${size} ${fullWidth ? 'btn-block' : ''} ${className}`;

  const content = (
    <>
      {badgeText && (
        <span className="btn-segmented-badge">
          {badgeText}
        </span>
      )}
      {Icon && iconPosition === 'left' && (
        <span className="btn-icon-bubble left">
          <Icon size={size === 'lg' ? 18 : 16} />
        </span>
      )}
      <span className="btn-label-text">{children}</span>
      {Icon && iconPosition === 'right' && (
        <span className="btn-icon-bubble right">
          <Icon size={size === 'lg' ? 18 : 16} />
        </span>
      )}
    </>
  );

  const motionProps = {
    whileHover: { y: -2, scale: 1.02 },
    whileTap: { y: 0, scale: 0.98 },
    transition: { type: 'spring', stiffness: 400, damping: 17 }
  };

  if (href) {
    return (
      <motion.a href={href} className={baseClasses} {...motionProps} {...props}>
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button type={type} onClick={onClick} className={baseClasses} {...motionProps} {...props}>
      {content}
    </motion.button>
  );
};

export default Button;
