import Nav from './components/Nav';
import HeroSlider from './components/HeroSlider';
import Brands from './components/Brands';
import StatsSection from './components/StatsSection';
import WhyChooseUs from './components/WhyChooseUs';
import News from './components/News';
import Announcements from './components/Announcements';
import TestimonialsSection from './components/TestimonialsSection';
import Companies from './components/Companies';
import CTASection from './components/CTASection';
import PartnersSection from './components/PartnersSection';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

export default function App() {
  return (
    <div className="font-sans antialiased min-h-screen flex flex-col">
      <Nav />
      <main className="flex-1">
        <HeroSlider />
        <Brands />
        <StatsSection />
        <WhyChooseUs />
        <News />
        <Announcements />
        <TestimonialsSection />
        <Companies />
        <CTASection />
        <PartnersSection />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
