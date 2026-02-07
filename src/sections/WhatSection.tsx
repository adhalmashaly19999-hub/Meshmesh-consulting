import { useEffect, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { ArrowRight, ArrowLeft, Users, Target, Settings, RefreshCw, Handshake } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function WhatSection() {
  const { t, isRTL } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const topCenterRef = useRef<HTMLDivElement>(null);
  const bottomCenterRef = useRef<HTMLDivElement>(null);
  const bottomRightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const leftCard = leftCardRef.current;
    const topCenter = topCenterRef.current;
    const bottomCenter = bottomCenterRef.current;
    const bottomRight = bottomRightRef.current;

    if (!section || !leftCard || !topCenter || !bottomCenter || !bottomRight) return;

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
          leftCard,
          { x: isRTL ? '70vw' : '-70vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          topCenter,
          { y: '-70vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          bottomCenter,
          { y: '70vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          bottomRight,
          { x: isRTL ? '-70vw' : '70vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        );

      // SETTLE (30% - 70%) - hold position

      // EXIT (70% - 100%)
      scrollTl
        .fromTo(
          leftCard,
          { x: 0, opacity: 1 },
          { x: isRTL ? '40vw' : '-40vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          topCenter,
          { y: 0, opacity: 1 },
          { y: '-35vh', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          bottomCenter,
          { y: 0, opacity: 1 },
          { y: '35vh', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          bottomRight,
          { x: 0, opacity: 1 },
          { x: isRTL ? '-40vw' : '40vw', opacity: 0, ease: 'power2.in' },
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

  const points = [
    { key: 'what.point1', icon: Users },
    { key: 'what.point2', icon: Target },
    { key: 'what.point3', icon: Settings },
    { key: 'what.point4', icon: RefreshCw },
    { key: 'what.point5', icon: Handshake },
  ];

  return (
    <section
      ref={sectionRef}
      id="what"
      className="section-pinned bg-[#F6F6F2] z-20"
      style={{ height: '100vh' }}
    >
      {/* Left Tall Card - Image + Principle */}
      <div
        ref={leftCardRef}
        className="card absolute overflow-hidden"
        style={{
          left: '6vw',
          top: '10vh',
          width: '28vw',
          height: '80vh',
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=900&fit=crop"
          alt="Founder working"
          className="w-full h-full img-editorial"
        />
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
          <p className="font-heading text-white text-lg font-medium">
            {t('approach.point1.title') as string}
          </p>
          <p className="font-body text-white/70 text-sm mt-1">
            {t('approach.point1.desc') as string}
          </p>
        </div>
      </div>

      {/* Top Center Wide Card - Team Photo + Label */}
      <div
        ref={topCenterRef}
        className="card absolute overflow-hidden"
        style={{
          left: '36vw',
          top: '10vh',
          width: '58vw',
          height: '26vh',
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=400&fit=crop"
          alt="Team collaboration"
          className="w-full h-full img-editorial"
        />
        <div className="absolute top-6 left-6">
          <span className="label-micro text-white/80 bg-black/50 px-3 py-1.5 rounded-full">
            {t('what.label') as string}
          </span>
        </div>
      </div>

      {/* Bottom Center White Card - Headline + Points */}
      <div
        ref={bottomCenterRef}
        className="card absolute p-8 lg:p-10 flex flex-col justify-between"
        style={{
          left: '36vw',
          top: '40vh',
          width: '34vw',
          height: '50vh',
        }}
      >
        <div>
          <h2 className="font-heading font-semibold text-[clamp(24px,2.5vw,36px)] leading-tight text-[#111] mb-4">
            {t('what.headline') as string}
          </h2>
          <p className="font-body text-[#6D6D6D] text-sm lg:text-base">
            {t('what.body') as string}
          </p>
        </div>
        <button
          onClick={() => scrollToSection('#how')}
          className="flex items-center gap-2 font-heading font-medium text-sm text-[#111] hover:text-[#6D6D6D] transition-colors self-start"
        >
          {t('nav.process') as string}
          <ArrowIcon className="w-4 h-4" />
        </button>
      </div>

      {/* Bottom Right Dark Card - Points List */}
      <div
        ref={bottomRightRef}
        className="card-dark absolute p-6 lg:p-8 overflow-y-auto"
        style={{
          left: '72vw',
          top: '40vh',
          width: '22vw',
          height: '50vh',
        }}
      >
        <div className="space-y-5">
          {points.map((point, index) => {
            const Icon = point.icon;
            return (
              <div key={index} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4 h-4 text-[#B9FF2C]" />
                </div>
                <p className="font-body text-white/90 text-sm leading-relaxed">
                  {t(point.key) as string}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
