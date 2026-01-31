import { motion } from 'framer-motion';
import SectionHeader from './ui/SectionHeader';
import { partners } from '../data/siteData';

export default function PartnersSection() {
  return (
    <section className="py-12 sm:py-16 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeader
          title="Our Partners"
          subtitle="Trusted by organizations that value quality and reliability."
          align="center"
          serif={false}
        />
        <motion.div
          className="flex flex-wrap items-center justify-center gap-8 sm:gap-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {partners.map((partner, i) => (
            <motion.div
              key={partner.id}
              className="h-16 sm:h-20 flex items-center justify-center grayscale hover:grayscale-0 opacity-70 hover:opacity-100 transition-all duration-300"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="max-h-full max-w-[120px] object-contain"
                loading="lazy"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
