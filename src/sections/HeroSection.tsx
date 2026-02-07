import { useEffect, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function HeroSection() {
  const { t, isRTL } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const cardARef = useRef<HTMLDivElement>(null);
  const cardBRef = useRef<HTMLDivElement>(null);
  const cardCRef = useRef<HTMLDivElement>(null);
  const cardDRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const cardA = cardARef.current;
    const cardB = cardBRef.current;
    const cardC = cardCRef.current;
    const cardD = cardDRef.current;

    if (!section || !cardA || !cardB || !cardC || !cardD) return;

    const ctx = gsap.context(() => {
      // Initial state - hidden
      gsap.set([cardA, cardB, cardC, cardD], { opacity: 0 });
      gsap.set(cardA, { x: isRTL ? '60vw' : '-60vw' });
      gsap.set(cardB, { x: isRTL ? '-60vw' : '60vw', scale: 0.96 });
      gsap.set(cardC, { y: '60vh' });
      gsap.set(cardD, { y: '60vh', scale: 0.98 });

      // Auto-play entrance animation
      const entranceTl = gsap.timeline({ delay: 0.3 });

      entranceTl
        .to(cardA, {
          x: 0,
          opacity: 1,
          duration: 0.9,
          ease: 'power3.out',
        })
        .to(
          cardB,
          {
            x: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: 'power3.out',
          },
          '<'
        )
        .to(
          cardC,
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
          },
          '-=0.82'
        )
        .to(
          cardD,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: 'power3.out',
          },
          '-=0.74'
        );

      // Scroll-driven exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all cards when scrolling back to top
            gsap.to([cardA, cardB, cardC, cardD], {
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              duration: 0.3,
            });
          },
        },
      });

      // EXIT phase (70% - 100%)
      scrollTl
        .fromTo(
          cardA,
          { x: 0, opacity: 1 },
          { x: isRTL ? '55vw' : '-55vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          cardB,
          { x: 0, opacity: 1 },
          { x: isRTL ? '-55vw' : '55vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          cardC,
          { y: 0, opacity: 1 },
          { y: '55vh', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          cardD,
          { y: 0, opacity: 1, scale: 1 },
          { y: '55vh', scale: 0.96, opacity: 0, ease: 'power2.in' },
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

  return (
    <section
      ref={sectionRef}
      className="section-pinned bg-[#F6F6F2] z-10"
      style={{ height: '100vh' }}
    >
      {/* Card A - Hero Title Card */}
      <div
        ref={cardARef}
        className="card absolute p-8 lg:p-10 flex flex-col justify-center"
        style={{
          left: '6vw',
          top: '10vh',
          width: '62vw',
          height: '34vh',
        }}
      >
        <span className="label-micro text-[#6D6D6D] mb-4">
          {t('hero.label') as string}
        </span>
        <h1 className="font-heading font-semibold text-[clamp(32px,4.5vw,64px)] leading-[0.95] text-[#111] mb-4">
          {t('hero.headline') as string}
        </h1>
        <p className="font-body text-[#6D6D6D] text-base lg:text-lg max-w-lg">
          {t('hero.subheadline') as string}
        </p>
      </div>

      {/* Card B - Portrait Card */}
      <div
        ref={cardBRef}
        className="card absolute overflow-hidden"
        style={{
          left: '70vw',
          top: '10vh',
          width: '24vw',
          height: '34vh',
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&h=800&fit=crop"
          alt="Professional portrait"
          className="w-full h-full img-editorial"
        />
      </div>

      {/* Card C - CTA Card */}
      <div
        ref={cardCRef}
        className="card absolute p-8 lg:p-10 flex flex-col justify-center"
        style={{
          left: '6vw',
          top: '48vh',
          width: '30vw',
          height: '42vh',
        }}
      >
        <button
          onClick={() => scrollToSection('#contact')}
          className="btn-accent w-full justify-center mb-6"
        >
          {t('hero.cta.primary') as string}
          <ArrowIcon className="w-4 h-4" />
        </button>
        <button
          onClick={() => scrollToSection('#how')}
          className="btn-secondary w-full justify-center mb-6"
        >
          {t('hero.cta.secondary') as string}
        </button>
        <p className="font-body text-sm text-[#6D6D6D] text-center">
          {t('hero.support') as string}
        </p>
      </div>

      {/* Card D - Wide Image Card */}
      <div
        ref={cardDRef}
        className="card absolute overflow-hidden"
        style={{
          left: '38vw',
          top: '48vh',
          width: '56vw',
          height: '42vh',
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200&h=600&fit=crop"
          alt="Team collaboration"
          className="w-full h-full img-editorial"
        />
        <div className="absolute bottom-6 left-6">
          <span className="caption-chip">{t('hero.chip') as string}</span>
        </div>
      </div>
    </section>
  );
}
