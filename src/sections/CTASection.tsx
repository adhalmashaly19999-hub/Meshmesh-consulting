import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { ArrowRight, ArrowLeft, Mail, Send } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function CTASection() {
  const { t, isRTL } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const leftCardRef = useRef<HTMLDivElement>(null);
  const rightCardRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const leftCard = leftCardRef.current;
    const rightCard = rightCardRef.current;

    if (!section || !leftCard || !rightCard) return;

    const ctx = gsap.context(() => {
      // Flowing section animation (not pinned)
      gsap.fromTo(
        leftCard,
        { x: isRTL ? '6vw' : '-6vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        rightCard,
        { x: isRTL ? '-6vw' : '6vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [isRTL]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', company: '', message: '' });
    }, 3000);
  };

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="section-flowing bg-[#F6F6F2] z-[70] py-20 lg:py-32"
    >
      <div className="px-6 lg:px-[6vw]">
        <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
          {/* Left Card - Contact Form */}
          <div
            ref={leftCardRef}
            className="card p-8 lg:p-10 flex-1"
          >
            <h2 className="font-heading font-semibold text-[clamp(28px,3vw,42px)] leading-tight text-[#111] mb-4">
              {t('cta.headline') as string}
            </h2>
            <p className="font-body text-[#6D6D6D] text-base mb-8">
              {t('cta.body') as string}
            </p>

            {isSubmitted ? (
              <div className="bg-[#B9FF2C]/20 rounded-xl p-8 text-center">
                <div className="w-16 h-16 rounded-full bg-[#B9FF2C] flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-[#111]" />
                </div>
                <h3 className="font-heading font-semibold text-xl text-[#111] mb-2">
                  {isRTL ? 'تم الإرسال!' : 'Message Sent!'}
                </h3>
                <p className="font-body text-[#6D6D6D]">
                  {isRTL
                    ? 'هنرجع لك في خلال يومين عمل.'
                    : 'We\'ll get back to you within 2 business days.'}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="font-body text-sm text-[#111] mb-2 block">
                      {isRTL ? 'الاسم' : 'Name'}
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-[#111]/10 bg-white font-body text-sm focus:outline-none focus:border-[#B9FF2C] focus:ring-2 focus:ring-[#B9FF2C]/20 transition-all"
                      placeholder={isRTL ? 'اسمك' : 'Your name'}
                    />
                  </div>
                  <div>
                    <label className="font-body text-sm text-[#111] mb-2 block">
                      {isRTL ? 'البريد الإلكتروني' : 'Email'}
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-[#111]/10 bg-white font-body text-sm focus:outline-none focus:border-[#B9FF2C] focus:ring-2 focus:ring-[#B9FF2C]/20 transition-all"
                      placeholder={isRTL ? 'بريدك الإلكتروني' : 'your@email.com'}
                    />
                  </div>
                </div>
                <div>
                  <label className="font-body text-sm text-[#111] mb-2 block">
                    {isRTL ? 'الشركة' : 'Company'}
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) =>
                      setFormData({ ...formData, company: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-[#111]/10 bg-white font-body text-sm focus:outline-none focus:border-[#B9FF2C] focus:ring-2 focus:ring-[#B9FF2C]/20 transition-all"
                    placeholder={isRTL ? 'اسم شركتك' : 'Your company name'}
                  />
                </div>
                <div>
                  <label className="font-body text-sm text-[#111] mb-2 block">
                    {isRTL ? 'الرسالة' : 'Message'}
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-[#111]/10 bg-white font-body text-sm focus:outline-none focus:border-[#B9FF2C] focus:ring-2 focus:ring-[#B9FF2C]/20 transition-all resize-none"
                    placeholder={
                      isRTL
                        ? 'إزاي نقدر نساعدك؟'
                        : 'How can we help you scale?'
                    }
                  />
                </div>
                <button type="submit" className="btn-accent w-full justify-center">
                  {t('cta.button') as string}
                  <ArrowIcon className="w-4 h-4" />
                </button>
                <p className="font-body text-xs text-[#6D6D6D] text-center flex items-center justify-center gap-2">
                  <Mail className="w-3 h-3" />
                  {isRTL
                    ? 'أو ارسل لنا على hello@meshmesh.co'
                    : 'Or email us at hello@meshmesh.co'}
                </p>
              </form>
            )}
          </div>

          {/* Right Card - Image */}
          <div
            ref={rightCardRef}
            className="card overflow-hidden flex-1 min-h-[400px] lg:min-h-0"
          >
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=800&fit=crop"
              alt="Modern office"
              className="w-full h-full img-editorial"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
