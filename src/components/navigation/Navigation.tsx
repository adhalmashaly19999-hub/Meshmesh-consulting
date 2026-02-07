import { useState, useEffect } from 'react';
import { useLanguage } from '@/context/LanguageContext';
import { Menu, X } from 'lucide-react';

export function Navigation() {
  const { language, setLanguage, t, isRTL } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { key: 'nav.work', href: '#clients' },
    { key: 'nav.services', href: '#what' },
    { key: 'nav.process', href: '#how' },
    { key: 'nav.pricing', href: '#approach' },
    { key: 'nav.contact', href: '#contact' },
  ];

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ar' : 'en');
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
          isScrolled
            ? 'bg-[#F6F6F2]/90 backdrop-blur-md py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="w-full px-6 lg:px-10 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            className="font-heading font-bold text-xl tracking-tight text-[#111]"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            MeshMesh
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.key}
                onClick={() => scrollToSection(link.href)}
                className="font-body text-sm text-[#111] hover:text-[#6D6D6D] transition-colors"
              >
                {t(link.key) as string}
              </button>
            ))}
          </div>

          {/* Right side: Language + CTA */}
          <div className="flex items-center gap-4">
            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="font-mono text-xs uppercase tracking-wider px-3 py-1.5 rounded-full border border-[#111]/20 hover:bg-[#111]/5 transition-colors"
            >
              {language === 'en' ? 'العربية' : 'English'}
            </button>

            {/* Desktop CTA */}
            <button
              onClick={() => scrollToSection('#contact')}
              className="hidden lg:flex btn-accent text-sm"
            >
              {t('nav.bookCall') as string}
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-[99] bg-[#F6F6F2] transition-transform duration-500 lg:hidden ${
          isMobileMenuOpen ? 'translate-x-0' : isRTL ? 'translate-x-full' : 'translate-x-[-100%]'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link) => (
            <button
              key={link.key}
              onClick={() => scrollToSection(link.href)}
              className="font-heading text-2xl text-[#111] hover:text-[#6D6D6D] transition-colors"
            >
              {t(link.key) as string}
            </button>
          ))}
          <button
            onClick={() => scrollToSection('#contact')}
            className="btn-accent mt-4"
          >
            {t('nav.bookCall') as string}
          </button>
        </div>
      </div>
    </>
  );
}
