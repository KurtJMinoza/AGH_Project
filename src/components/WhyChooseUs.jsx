import { motion } from 'framer-motion';
import * as FaIcons from 'react-icons/fa';
import SectionHeader from './ui/SectionHeader';
import { features } from '../data/siteData';

const iconMap = {
  FaLayerGroup: FaIcons.FaLayerGroup,
  FaHandshake: FaIcons.FaHandshake,
  FaChartLine: FaIcons.FaChartLine,
  FaHeadset: FaIcons.FaHeadset,
};

export default function WhyChooseUs() {
  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeader
          title="Why Choose AH"
          subtitle="One group, multiple strengths—delivering value across every touchpoint."
          align="center"
          serif={false}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {features.map((feature, i) => {
            const Icon = iconMap[feature.icon] || FaIcons.FaStar;
            return (
              <motion.div
                key={feature.id}
                className="text-center p-6 rounded-xl border border-gray-200 bg-white hover:border-[#02350D]/30 hover:shadow-lg transition-all duration-300 group"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#02350D]/5 flex items-center justify-center text-[#02350D] group-hover:bg-[#F9A71A]/20 transition-colors">
                  <Icon className="text-2xl" />
                </div>
                <h3 className="text-lg font-semibold text-[#02350D] mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
