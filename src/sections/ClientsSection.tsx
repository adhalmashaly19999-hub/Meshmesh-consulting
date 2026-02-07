import { useEffect, useRef } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function ClientsSection() {
  const { t, isRTL } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const titleCardRef = useRef<HTMLDivElement>(null);
  const meshmeshCardRef = useRef<HTMLDivElement>(null);
  const adhamCardRef = useRef<HTMLDivElement>(null);
  const imageCard1Ref = useRef<HTMLDivElement>(null);
  const imageCard2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const titleCard = titleCardRef.current;
    const meshmeshCard = meshmeshCardRef.current;
    const adhamCard = adhamCardRef.current;
    const imageCard1 = imageCard1Ref.current;
    const imageCard2 = imageCard2Ref.current;

    if (!section || !titleCard || !meshmeshCard || !adhamCard || !imageCard1 || !imageCard2) return;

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
          titleCard,
          { x: isRTL ? '60vw' : '-60vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          imageCard1,
          { x: isRTL ? '-60vw' : '60vw', opacity: 0 },
          { x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          meshmeshCard,
          { y: '70vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          adhamCard,
          { y: '70vh', x: isRTL ? '-10vw' : '10vw', opacity: 0 },
          { y: 0, x: 0, opacity: 1, ease: 'none' },
          0
        )
        .fromTo(
          imageCard2,
          { y: '50vh', opacity: 0 },
          { y: 0, opacity: 1, ease: 'none' },
          0.1
        );

      // SETTLE (30% - 70%) - hold

      // EXIT (70% - 100%)
      scrollTl
        .fromTo(
          titleCard,
          { x: 0, opacity: 1 },
          { x: isRTL ? '40vw' : '-40vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          imageCard1,
          { x: 0, opacity: 1 },
          { x: isRTL ? '-40vw' : '40vw', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          meshmeshCard,
          { y: 0, opacity: 1 },
          { y: '40vh', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          adhamCard,
          { y: 0, opacity: 1 },
          { y: '40vh', opacity: 0, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          imageCard2,
          { y: 0, opacity: 1 },
          { y: '30vh', opacity: 0, ease: 'power2.in' },
          0.7
        );
    }, section);

    return () => ctx.revert();
  }, [isRTL]);

  // Placeholder logos as styled divs
  const LogoPlaceholder = ({ name, color }: { name: string; color: string }) => (
    <div className="flex items-center justify-center h-16 px-6 rounded-xl bg-[#111]/5 hover:bg-[#111]/10 transition-colors">
      <div className={`w-3 h-3 rounded-full ${color} mr-3`} />
      <span className="font-heading font-medium text-sm text-[#111]">{name}</span>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      id="clients"
      className="section-pinned bg-[#F6F6F2] z-50"
      style={{ height: '100vh' }}
    >
      {/* Title Card */}
      <div
        ref={titleCardRef}
        className="card absolute p-8 lg:p-10 flex flex-col justify-center"
        style={{
          left: '6vw',
          top: '10vh',
          width: '44vw',
          height: '28vh',
        }}
      >
        <span className="label-micro text-[#6D6D6D] mb-4">
          {t('clients.label') as string}
        </span>
        <h2 className="font-heading font-semibold text-[clamp(24px,2.5vw,36px)] leading-tight text-[#111]">
          {t('clients.headline') as string}
        </h2>
      </div>

      {/* Top Right Image Card */}
      <div
        ref={imageCard1Ref}
        className="card absolute overflow-hidden"
        style={{
          left: '52vw',
          top: '10vh',
          width: '42vw',
          height: '28vh',
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1000&h=400&fit=crop"
          alt="Business team"
          className="w-full h-full img-editorial"
        />
      </div>

      {/* MeshMesh Clients Card */}
      <div
        ref={meshmeshCardRef}
        className="card absolute p-6 lg:p-8"
        style={{
          left: '6vw',
          top: '42vh',
          width: '44vw',
          height: '48vh',
        }}
      >
        <h3 className="font-heading font-semibold text-lg text-[#111] mb-2">
          {t('clients.meshmesh.title') as string}
        </h3>
        <p className="font-body text-sm text-[#6D6D6D] mb-6">
          {t('clients.meshmesh.desc') as string}
        </p>
        <div className="grid grid-cols-2 gap-3">
          <LogoPlaceholder name="TechFlow" color="bg-blue-500" />
          <LogoPlaceholder name="Nexus Labs" color="bg-purple-500" />
          <LogoPlaceholder name="ScaleUp MENA" color="bg-emerald-500" />
          <LogoPlaceholder name="Venture X" color="bg-orange-500" />
        </div>
      </div>

      {/* Adham Experience Card */}
      <div
        ref={adhamCardRef}
        className="card-dark absolute p-6 lg:p-8"
        style={{
          left: '52vw',
          top: '42vh',
          width: '20vw',
          height: '48vh',
        }}
      >
        <h3 className="font-heading font-semibold text-lg text-white mb-2">
          {t('clients.adham.title') as string}
        </h3>
        <p className="font-body text-sm text-white/60 mb-6">
          {t('clients.adham.desc') as string}
        </p>
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#B9FF2C]" />
            <span className="font-body text-sm text-white/80">Startup Inc.</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#B9FF2C]" />
            <span className="font-body text-sm text-white/80">Growth Co.</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#B9FF2C]" />
            <span className="font-body text-sm text-white/80">Scale Platform</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-[#B9FF2C]" />
            <span className="font-body text-sm text-white/80">Venture Hub</span>
          </div>
        </div>
      </div>

      {/* Bottom Right Image Card */}
      <div
        ref={imageCard2Ref}
        className="card absolute overflow-hidden"
        style={{
          left: '74vw',
          top: '42vh',
          width: '20vw',
          height: '48vh',
        }}
      >
        <img
          src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=500&h=700&fit=crop"
          alt="Team working"
          className="w-full h-full img-editorial"
        />
      </div>
    </section>
  );
}
