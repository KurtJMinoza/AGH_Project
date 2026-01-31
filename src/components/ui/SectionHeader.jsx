import { motion } from 'framer-motion';

/**
 * Reusable section header with optional subtitle.
 * @param {string} title - Main heading
 * @param {string} [subtitle] - Optional description below title
 * @param {'center'|'left'} [align='center'] - Text alignment
 * @param {boolean} [serif=false] - Use Playfair Display for title
 * @param {'default'|'dark'} [variant='default'] - default = green text, dark = white text for dark bg
 * @param {string} [className] - Extra classes for wrapper
 */
export default function SectionHeader({ title, subtitle, align = 'center', serif = false, variant = 'default', className = '' }) {
  const alignClass = align === 'center' ? 'text-center' : 'text-left';
  const isDark = variant === 'dark';
  const titleClass = serif
    ? `font-serif ${isDark ? 'text-white' : 'text-[#02350D]'}`
    : `font-bold ${isDark ? 'text-white' : 'text-[#02350D]'}`;
  const subtitleClass = isDark ? 'text-white/80' : 'text-gray-600';

  return (
    <motion.div
      className={`mb-8 sm:mb-10 ${alignClass} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
    >
      <h2
        className={`text-2xl sm:text-3xl lg:text-4xl ${titleClass}`}
        style={serif ? { fontFamily: "'Playfair Display', serif" } : undefined}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`text-sm sm:text-base mt-2 max-w-2xl ${subtitleClass} ${align === 'center' ? 'mx-auto' : ''}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
