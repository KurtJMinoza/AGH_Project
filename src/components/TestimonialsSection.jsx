import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { motion } from 'framer-motion';
import { FaQuoteLeft } from 'react-icons/fa';
import 'swiper/css';
import 'swiper/css/pagination';
import SectionHeader from './ui/SectionHeader';
import { testimonials } from '../data/siteData';

export default function TestimonialsSection() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeader
          title="What People Say"
          subtitle="Trusted by partners and clients across our industries."
          align="center"
          serif={true}
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={24}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 1 },
              1024: { slidesPerView: 2 },
            }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            className="pb-12"
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.id}>
                <div className="h-full bg-white rounded-xl shadow-md p-6 sm:p-8 border border-gray-200 hover:shadow-lg transition-shadow">
                  <FaQuoteLeft className="text-[#F9A71A] text-2xl mb-4 opacity-80" />
                  <blockquote className="text-gray-700 text-base sm:text-lg leading-relaxed mb-6">
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <div className="border-t border-gray-200 pt-4">
                    <cite className="not-italic font-semibold text-[#02350D]">{t.author}</cite>
                    <p className="text-sm text-gray-600 mt-0.5">
                      {t.role}, {t.company}
                    </p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
}
