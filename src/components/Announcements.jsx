import { FaBriefcase } from 'react-icons/fa';
import SectionHeader from './ui/SectionHeader';
import Card from './ui/Card';
import { announcements } from '../data/siteData';

export default function Announcements() {
  return (
    <section className="py-8 sm:py-12 lg:py-16 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6">
        <SectionHeader
          title="Announcements"
          subtitle="Latest notices and updates from our brands."
          align="center"
          serif={true}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {announcements.map((item, i) => (
            <Card
              key={item.id}
              image={item.img}
              imageAlt={item.alt}
              icon={!item.img && item.icon ? <FaBriefcase className="text-[#02350D] text-3xl" /> : null}
              title={item.title}
              description={item.desc}
              motionDelay={i * 0.06}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
