import { motion } from 'framer-motion';

/**
 * Reusable card: optional image/icon area, title, description, optional link/action.
 * Used for News, Announcements, Features, etc.
 */
export default function Card({
  image,
  imageAlt,
  icon,
  iconClassName = 'text-[#02350D] text-4xl',
  title,
  description,
  linkLabel,
  linkHref,
  className = '',
  motionDelay = 0,
  children,
}) {
  return (
    <motion.article
      className={`bg-white shadow-md rounded-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300 ${className}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: motionDelay }}
    >
      {(image || icon) && (
        <div className="h-40 sm:h-44 lg:h-48 bg-white flex items-center justify-center p-4 border-b border-gray-100">
          {image ? (
            <img src={image} alt={imageAlt ?? ''} className="max-h-full max-w-full object-contain" loading="lazy" />
          ) : (
            <div className={`flex items-center justify-center ${iconClassName}`}>{icon}</div>
          )}
        </div>
      )}
      <div className="p-4 sm:p-5">
        {title && <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">{title}</h3>}
        {description && <p className="text-gray-600 text-sm mb-4">{description}</p>}
        {children}
        {linkLabel && linkHref && (
          <a href={linkHref} className="text-[#02350D] font-medium hover:underline inline-flex items-center gap-1">
            {linkLabel}
            <span aria-hidden>→</span>
          </a>
        )}
      </div>
    </motion.article>
  );
}
