import { useEffect, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Search, MapPin, Rocket, ArrowRight, ArrowLeft } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function HowSection() {
  const { t, isRTL } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const topLeftRef = useRef<HTMLDivElement>(null);
  const topRightRef = useRef<HTMLDivElement>(null);
  const bottomLeftRef = useRef<HTMLDivElement>(null);
  const bottomRightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const topLeft = topLeftRef.current;
    const topRight = topRightRef.current;
    const bottomLeft = bottomLeftRef.current;
    const bottomRight = bottomRightRef.current;

    if (!section || !topLeft || !topRight || !bottomLeft || !bottomRight) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        },
      });

      // ENTRANCE (0% - 30%)
      scrollTl
        .fromTo(
          topLeft,
          { x: isRTL ? '60vw' : '-60vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          topRight,
          { x: isRTL ? '-60vw' : '60vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          bottomLeft,
          { x: isRTL ? '60vw' : '-60vw', y: '20vh', opacity: 0 },
          { x: 0, y: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          bottomRight,
          { x: isRTL ? '-60vw' : '60vw', y: '20vh', opacity: 0 },
          { x: 0, y: 0, opacity: 1, ease: 'none' },
          0
        );

      // SETTLE (30% - 70%) - hold

      // EXIT (70% - 100%)
      scrollTl
        .fromTo(
          topLeft,
          { x: 0, opacity: 1 },
          { x: isRTL ? '50vw' : '-50vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          topRight,
          { x: 0, opacity: 1 },
          { x: isRTL ? '-50vw' : '50vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          bottomLeft,
          { x: 0, y: 0, opacity: 1 },
          { x: isRTL ? '50vw' : '-50vw', y: '20vh', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          bottomRight,
          { x: 0, y: 0, opacity: 1 },
          { x: isRTL ? '-50vw' : '50vw', y: '20vh', opacity: 0, ease: 'power2.in' },
          0.7
        );
    }, section);

    return () => ctx.revert();
  }, [isRTL]);

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const steps = [
    {
      num: '01',
      titleKey: 'how.step1.title',
      descKey: 'how.step1.desc',
      icon: Search,
    },
    {
      num: '02',
      titleKey: 'how.step2.title',
      descKey: 'how.step2.desc',
      icon: MapPin,
    },
    {
      num: '03',
      titleKey: 'how.step3.title',
      descKey: 'how.step3.desc',
      icon: Rocket,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="how"
      className="section-pinned bg-[#F6F6F2] z-30"
      style={{ height: '100vh' }}
    >
      {/* Top Left Dark Card - Title */}
      <div
        ref={topLeftRef}
        className="card-dark absolute p-8 lg:p-10 flex flex-col justify-center"
        style={{
          left: '6vw',
          top: '10vh',
          width: '44vw',
          height: '28vh',
        }}
      >
        <span className="label-micro text-white/60 mb-4">
          {t('how.label') as string}
        </span>
        <h2 className="font-heading font-semibold text-[clamp(28px,3vw,42px)] leading-tight text-white">
          {t('how.headline') as string}
        </h2>
      </div>

      {/* Top Right Image Card */}
      <div
        ref={topRightRef}
        className="card absolute overflow-hidden"
        style={{
          left: '52vw',
          top: '10vh',
          width: '42vw',
          height: '28vh',
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1000&h=400&fit=crop"
          alt="Strategy meeting"
          className="w-full h-full img-editorial"
        />
      </div>

      {/* Bottom Left Image Card */}
      <div
        ref={bottomLeftRef}
        className="card absolute overflow-hidden"
        style={{
          left: '6vw',
          top: '42vh',
          width: '44vw',
          height: '48vh',
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=800&h=600&fit=crop"
          alt="Implementation"
          className="w-full h-full img-editorial"
        />
      </div>

      {/* Bottom Right White Card - Steps List */}
      <div
        ref={bottomRightRef}
        className="card absolute p-8 lg:p-10 flex flex-col justify-between"
        style={{
          left: '52vw',
          top: '42vh',
          width: '42vw',
          height: '48vh',
        }}
      >
        <div className="space-y-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#B9FF2C] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-[#111]" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-mono text-xs text-[#6D6D6D]">
                      {step.num}
                    </span>
                    <h3 className="font-heading font-semibold text-lg text-[#111]">
                      {t(step.titleKey) as string}
                    </h3>
                  </div>
                  <p className="font-body text-sm text-[#6D6D6D] leading-relaxed">
                    {t(step.descKey) as string}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
        <button
          onClick={() => scrollToSection('#contact')}
          className="btn-accent w-full justify-center mt-4"
        >
          {t('how.cta') as string}
          <ArrowIcon className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
