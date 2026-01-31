import { useRef, useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation, EffectFade } from 'swiper/modules';
import * as FaIcons from 'react-icons/fa';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { heroSlides } from '../data/siteData';

const iconMap = {
  FaLayerGroup: FaIcons.FaLayerGroup,
  FaMountain: FaIcons.FaMountain,
  FaBuilding: FaIcons.FaBuilding,
  FaHandHoldingUsd: FaIcons.FaHandHoldingUsd,
  FaStore: FaIcons.FaStore,
};

const AUTOPLAY_DELAY = 5000;

export default function HeroSlider() {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(0);
    const start = performance.now();
    const tick = () => {
      const elapsed = performance.now() - start;
      const pct = Math.min(100, (elapsed / AUTOPLAY_DELAY) * 100);
      setProgress(pct);
      if (pct < 100) requestAnimationFrame(tick);
    };
    const id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [activeIndex]);

  return (
    <section className="hero-section relative h-[560px] sm:h-[700px] lg:h-[760px] overflow-hidden">
      <div className="hero-bg absolute inset-0" />
      <div className="container mx-auto px-4 sm:px-6 lg:px-4 h-full relative z-10 flex items-center">
        <Swiper
          className="hero-swiper w-full h-full"
          modules={[Autoplay, Pagination, Navigation, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          loop
          autoplay={{ delay: AUTOPLAY_DELAY, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation
          onSwiper={(swiper) => { swiperRef.current = swiper; }}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
        >
          {heroSlides.map((slide) => {
            const Icon = iconMap[slide.metaIcon] || FaIcons.FaCircle;
            return (
              <SwiperSlide key={slide.id}>
                <div className="h-full flex items-center">
                  <div className="w-full grid grid-cols-1 md:grid-cols-[420px_1fr] gap-6 md:gap-10 px-2 md:px-5">
                    <div className="w-full max-w-[420px] mx-auto bg-white/97 rounded-xl p-6 shadow-[0_20px_50px_rgba(0,0,0,0.32)]">
                      <img
                        src={slide.logo}
                        alt={slide.logoAlt}
                        className="w-full h-auto max-h-[280px] object-contain block"
                        loading={slide.id === 'agc' ? 'eager' : 'lazy'}
                      />
                    </div>
                    <div className="text-white text-center md:text-left flex flex-col justify-center">
                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm backdrop-blur-sm w-fit mx-auto md:mx-0 mb-3">
                        <Icon className="text-[#F9A71A] shrink-0" />
                        <span>{slide.meta}</span>
                      </div>
                      <h1 className="text-3xl sm:text-4xl font-extrabold text-[#F9A71A] mb-2 drop-shadow-md relative inline-block">
                        {slide.title}
                        <span className="absolute left-1/2 md:left-0 bottom-[-6px] w-12 h-0.5 bg-gradient-to-r from-transparent via-[#F9A71A] to-transparent md:from-[#F9A71A] md:to-transparent rounded -translate-x-1/2 md:translate-x-0" />
                      </h1>
                      <p className="text-lg sm:text-xl text-white/90 max-w-xl mx-auto md:mx-0">
                        {slide.subtitle}
                      </p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            );
          })}
        </Swiper>
      </div>
      {/* Progress bar & counter */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/20 z-20" aria-hidden>
        <div
          className="h-full bg-gradient-to-r from-[#F9A71A] to-[#f5b83d] rounded-r transition-[width] duration-100"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="absolute bottom-14 right-4 md:right-5 z-20 text-white/70 text-sm" aria-live="polite">
        {activeIndex + 1} / {heroSlides.length}
      </div>
    </section>
  );
}
