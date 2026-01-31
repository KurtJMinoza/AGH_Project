import { motion } from 'framer-motion';
import SectionHeader from './ui/SectionHeader';
import Button from './ui/Button';
import Card from './ui/Card';
import { newsItems } from '../data/siteData';

export default function News() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <SectionHeader title="News" align="left" serif={true} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {newsItems.map((item, i) => (
            <Card
              key={item.id}
              image={item.img}
              imageAlt={item.alt}
              title={item.title}
              description={item.desc}
              linkLabel="Read More"
              linkHref={item.href}
              motionDelay={i * 0.08}
            />
          ))}
        </div>
        <motion.div
          className="flex justify-center md:justify-end"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Button as="a" href="#">More News</Button>
        </motion.div>
      </div>
    </section>
  );
}
