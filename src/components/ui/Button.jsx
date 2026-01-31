import { motion } from 'framer-motion';

const variants = {
  primary: 'bg-[#02350D] text-white hover:bg-[#045014] shadow-md hover:shadow-lg border-transparent',
  secondary: 'bg-[#F9A71A] text-[#02350D] hover:bg-[#e69610] shadow-md hover:shadow-lg border-transparent',
  outline: 'bg-transparent text-[#02350D] border-2 border-[#02350D] hover:bg-[#02350D] hover:text-white',
  ghost: 'bg-transparent text-[#02350D] hover:bg-gray-100',
};

/**
 * Reusable button with variants.
 * @param {'primary'|'secondary'|'outline'|'ghost'} [variant='primary']
 * @param {'button'|'submit'|'reset'} [type='button']
 * @param {string} [className] - Extra classes
 * @param {React.ReactNode} children
 */
export default function Button({
  variant = 'primary',
  type = 'button',
  className = '',
  children,
  as: Component = 'button',
  ...props
}) {
  const baseClass = 'inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-2.5 sm:py-3 rounded font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#02350D] focus-visible:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed';
  const variantClass = variants[variant] || variants.primary;

  const combined = `${baseClass} ${variantClass} ${className}`.trim();

  if (Component === 'a') {
    return (
      <motion.a
        href={props.href}
        className={combined}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        {...props}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      className={combined}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      {...props}
    >
      {children}
    </motion.button>
  );
}
