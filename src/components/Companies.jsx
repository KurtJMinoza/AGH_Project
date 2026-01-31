import { motion } from 'framer-motion';
import SectionHeader from './ui/SectionHeader';
import { companies } from '../data/siteData';

export default function Companies() {
  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeader
          title="Our Companies"
          subtitle="The businesses that make up the Amalgated Holdings group."
          align="left"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {companies.map((company, i) => (
            <motion.div
              key={company.id}
              className="campus-card text-center"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
            >
              <div className="h-48 sm:h-56 lg:h-64 bg-white rounded-lg mb-4 flex items-center justify-center border border-gray-200 p-6">
                <img
                  src={company.img}
                  alt={company.alt}
                  className="max-h-full max-w-full object-contain"
                  loading="lazy"
                />
              </div>
              <h3 className="text-base sm:text-lg font-semibold text-gray-800">{company.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
