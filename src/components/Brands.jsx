import { motion } from 'framer-motion';
import { FaBriefcase } from 'react-icons/fa';
import SectionHeader from './ui/SectionHeader';
import { brands } from '../data/siteData';

export default function Brands() {
  return (
    <section className="py-10 sm:py-12 lg:py-16 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeader
          title="Our Brands"
          subtitle="Explore our business units and partner companies."
          align="center"
        />
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 lg:gap-8 justify-items-center">
          {brands.map((brand, i) => (
            <motion.a
              key={brand.id}
              href={brand.href}
              className="brand-chip group w-full max-w-[180px] text-center"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
            >
              <div className="brand-chip__circle">
                {brand.img ? (
                  <img src={brand.img} alt={brand.label} loading="lazy" className="brand-chip__img" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[#02350D]">
                    <FaBriefcase className="text-3xl" />
                  </div>
                )}
              </div>
              <div className="brand-chip__label">{brand.label}</div>
              <div className="brand-chip__meta">{brand.meta}</div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
