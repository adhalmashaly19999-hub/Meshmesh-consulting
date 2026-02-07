import { useEffect, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Check, X, TrendingUp, Building2, Rocket, Users, Briefcase } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function WhoSection() {
  const { t, isRTL } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const idealCardRef = useRef<HTMLDivElement>(null);
  const notCardRef = useRef<HTMLDivElement>(null);
  const imageCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const idealCard = idealCardRef.current;
    const notCard = notCardRef.current;
    const imageCard = imageCardRef.current;

    if (!section || !header || !idealCard || !notCard || !imageCard) return;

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
          header,
          { y: '-50vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          idealCard,
          { x: isRTL ? '60vw' : '-60vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          notCard,
          { x: isRTL ? '-60vw' : '60vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          imageCard,
          { y: '50vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0
        );

      // SETTLE (30% - 70%) - hold

      // EXIT (70% - 100%)
      scrollTl
        .fromTo(
          header,
          { y: 0, opacity: 1 },
          { y: '-30vh', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          idealCard,
          { x: 0, opacity: 1 },
          { x: isRTL ? '40vw' : '-40vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          notCard,
          { x: 0, opacity: 1 },
          { x: isRTL ? '-40vw' : '40vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          imageCard,
          { y: 0, opacity: 1 },
          { y: '40vh', opacity: 0, ease: 'power2.in' },
          0.7
        );
    }, section);

    return () => ctx.revert();
  }, [isRTL]);

  const idealItems = [
    { key: 'who.ideal.1', icon: TrendingUp },
    { key: 'who.ideal.2', icon: Building2 },
    { key: 'who.ideal.3', icon: Rocket },
    { key: 'who.ideal.4', icon: Users },
    { key: 'who.ideal.5', icon: Briefcase },
  ];

  const notItems = [
    'who.not.1',
    'who.not.2',
    'who.not.3',
    'who.not.4',
  ];

  return (
    <section
      ref={sectionRef}
      id="who"
      className="section-pinned bg-[#F6F6F2] z-40"
      style={{ height: '100vh' }}
    >
      {/* Header Card */}
      <div
        ref={headerRef}
        className="card absolute p-6 lg:p-8 flex items-center justify-between"
        style={{
          left: '6vw',
          top: '10vh',
          width: '88vw',
          height: '14vh',
        }}
      >
        <div>
          <span className="label-micro text-[#6D6D6D] mb-2 block">
            {t('who.label') as string}
          </span>
          <h2 className="font-heading font-semibold text-[clamp(24px,2.5vw,36px)] leading-tight text-[#111]">
            {t('who.headline') as string}
          </h2>
        </div>
      </div>

      {/* Ideal Clients Card */}
      <div
        ref={idealCardRef}
        className="card absolute p-6 lg:p-8"
        style={{
          left: '6vw',
          top: '28vh',
          width: '42vw',
          height: '62vh',
        }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-[#B9FF2C] flex items-center justify-center">
            <Check className="w-5 h-5 text-[#111]" />
          </div>
          <h3 className="font-heading font-semibold text-xl text-[#111]">
            {t('who.ideal.title') as string}
          </h3>
        </div>
        <div className="space-y-4">
          {idealItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-[#B9FF2C]/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon className="w-4 h-4 text-[#111]" />
                </div>
                <p className="font-body text-[#111] text-sm leading-relaxed">
                  {t(item.key) as string}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Not For Card */}
      <div
        ref={notCardRef}
        className="card-dark absolute p-6 lg:p-8"
        style={{
          left: '52vw',
          top: '28vh',
          width: '20vw',
          height: '62vh',
        }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
            <X className="w-5 h-5 text-white/70" />
          </div>
          <h3 className="font-heading font-semibold text-xl text-white">
            {t('who.not.title') as string}
          </h3>
        </div>
        <div className="space-y-4">
          {notItems.map((key, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-white/40 flex-shrink-0 mt-2" />
              <p className="font-body text-white/70 text-sm leading-relaxed">
                {t(key) as string}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Image Card */}
      <div
        ref={imageCardRef}
        className="card absolute overflow-hidden"
        style={{
          left: '74vw',
          top: '28vh',
          width: '20vw',
          height: '62vh',
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=500&h=800&fit=crop"
          alt="Professional meeting"
          className="w-full h-full img-editorial"
        />
      </div>
    </section>
  );
}
