import { useEffect, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Handshake, TrendingUp, Settings, Clock } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function ApproachSection() {
  const { t, isRTL } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const leftDarkRef = useRef<HTMLDivElement>(null);
  const topRightRef = useRef<HTMLDivElement>(null);
  const bottomRightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const leftDark = leftDarkRef.current;
    const topRight = topRightRef.current;
    const bottomRight = bottomRightRef.current;

    if (!section || !leftDark || !topRight || !bottomRight) return;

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
          leftDark,
          { x: isRTL ? '70vw' : '-70vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          topRight,
          { y: '-70vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          bottomRight,
          { y: '70vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0
        );

      // SETTLE (30% - 70%) - hold

      // EXIT (70% - 100%)
      scrollTl
        .fromTo(
          leftDark,
          { x: 0, opacity: 1 },
          { x: isRTL ? '40vw' : '-40vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          topRight,
          { y: 0, opacity: 1 },
          { y: '-35vh', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          bottomRight,
          { y: 0, opacity: 1 },
          { y: '35vh', opacity: 0, ease: 'power2.in' },
          0.7
        );
    }, section);

    return () => ctx.revert();
  }, [isRTL]);

  const principles = [
    {
      titleKey: 'approach.point1.title',
      descKey: 'approach.point1.desc',
      icon: Handshake,
    },
    {
      titleKey: 'approach.point2.title',
      descKey: 'approach.point2.desc',
      icon: TrendingUp,
    },
    {
      titleKey: 'approach.point3.title',
      descKey: 'approach.point3.desc',
      icon: Settings,
    },
    {
      titleKey: 'approach.point4.title',
      descKey: 'approach.point4.desc',
      icon: Clock,
    },
  ];

  return (
    <section
      ref={sectionRef}
      id="approach"
      className="section-pinned bg-[#F6F6F2] z-[60]"
      style={{ height: '100vh' }}
    >
      {/* Left Dark Metrics Card */}
      <div
        ref={leftDarkRef}
        className="card-dark absolute p-8 lg:p-10 flex flex-col justify-between"
        style={{
          left: '6vw',
          top: '10vh',
          width: '44vw',
          height: '80vh',
        }}
      >
        <div>
          <span className="label-micro text-white/60 mb-4 block">
            {t('approach.label') as string}
          </span>
          <h2 className="font-heading font-semibold text-[clamp(28px,3vw,42px)] leading-tight text-white mb-6">
            {t('approach.headline') as string}
          </h2>
          <p className="font-body text-white/70 text-base leading-relaxed">
            {t('approach.body') as string}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {principles.map((principle, index) => {
            const Icon = principle.icon;
            return (
              <div key={index} className="bg-white/5 rounded-xl p-4">
                <div className="w-10 h-10 rounded-full bg-[#B9FF2C] flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5 text-[#111]" />
                </div>
                <h4 className="font-heading font-semibold text-white text-sm mb-1">
                  {t(principle.titleKey) as string}
                </h4>
                <p className="font-body text-white/60 text-xs leading-relaxed">
                  {t(principle.descKey) as string}
                </p>
              </div>
            );
          })}
        </div>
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
          src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1000&h=400&fit=crop"
          alt="Team collaboration"
          className="w-full h-full img-editorial"
        />
      </div>

      {/* Bottom Right Quote Card */}
      <div
        ref={bottomRightRef}
        className="card absolute p-8 lg:p-10 flex flex-col justify-center"
        style={{
          left: '52vw',
          top: '42vh',
          width: '42vw',
          height: '48vh',
        }}
      >
        <div className="mb-6">
          <svg
            className="w-10 h-10 text-[#B9FF2C]"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
          </svg>
        </div>
        <blockquote className="font-heading text-xl lg:text-2xl text-[#111] leading-relaxed mb-6">
          {isRTL
            ? 'مشمش حول funnel بتاعنا لنظام نقدر نشغله من غير تخمين.'
            : 'MeshMesh turned our funnel into a system we can run without guessing.'}
        </blockquote>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#111]/10 flex items-center justify-center">
            <span className="font-heading font-semibold text-sm">FM</span>
          </div>
          <div>
            <p className="font-body text-sm font-medium text-[#111]">
              {isRTL ? 'مؤسس، B2B SaaS' : 'Founder, B2B SaaS'}
            </p>
            <p className="font-body text-xs text-[#6D6D6D]">
              {isRTL ? 'القاهرة، مصر' : 'Cairo, Egypt'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
