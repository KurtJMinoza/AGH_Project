import { motion } from 'framer-motion';
import Button from './ui/Button';
import { ctaBlocks } from '../data/siteData';

export default function CTASection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:items-stretch">
          {ctaBlocks.map((cta, i) => (
            <motion.div
              key={cta.id}
              className="rounded-2xl p-8 sm:p-10 text-center border-2 border-[#02350D]/10 bg-gray-50/50 hover:border-[#02350D]/20 hover:bg-gray-50 transition-all duration-300 flex flex-col"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <h3 className="text-2xl sm:text-3xl font-bold text-[#02350D] mb-3">{cta.title}</h3>
              <p className="text-gray-600 mb-6 max-w-md mx-auto flex-1">{cta.subtitle}</p>
              <div className="flex justify-center">
                <Button as="a" href={cta.buttonHref} variant={cta.variant} className="min-w-[200px]">
                  {cta.buttonLabel}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
