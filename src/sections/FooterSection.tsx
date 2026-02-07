import { useLanguage } from '@/context/LanguageContext';
import { Linkedin, Twitter } from 'lucide-react';

export function FooterSection() {
  const { t, language } = useLanguage();

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#111] text-white py-12 lg:py-16 z-[80]">
      <div className="px-6 lg:px-[6vw]">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mb-12">
          {/* Logo and Tagline */}
          <div>
            <h3 className="font-heading font-bold text-2xl mb-2">MeshMesh</h3>
            <p className="font-body text-white/60 text-sm">
              {t('footer.tagline') as string}
            </p>
            <div className="flex items-center gap-4 mt-4">
              <span className="label-micro text-white/40">
                {t('footer.focus') as string}
              </span>
              <span className="w-1 h-1 rounded-full bg-white/20" />
              <span className="label-micro text-white/40">
                {t('footer.operator') as string}
              </span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap gap-6">
            {[
              { key: 'nav.work', href: '#clients' },
              { key: 'nav.services', href: '#what' },
              { key: 'nav.process', href: '#how' },
              { key: 'nav.pricing', href: '#approach' },
              { key: 'nav.contact', href: '#contact' },
            ].map((link) => (
              <a
                key={link.key}
                href={link.href}
                className="font-body text-sm text-white/60 hover:text-white transition-colors"
              >
                {t(link.key) as string}
              </a>
            ))}
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <Twitter className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col lg:flex-row justify-between items-center gap-4">
          <p className="font-body text-xs text-white/40">
            &copy; {currentYear} MeshMesh Consulting. {t('footer.rights') as string}
          </p>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="font-body text-xs text-white/40 hover:text-white/60 transition-colors"
            >
              {language === 'en' ? 'Privacy Policy' : 'سياسة الخصوصية'}
            </a>
            <a
              href="#"
              className="font-body text-xs text-white/40 hover:text-white/60 transition-colors"
            >
              {language === 'en' ? 'Terms of Service' : 'شروط الخدمة'}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
