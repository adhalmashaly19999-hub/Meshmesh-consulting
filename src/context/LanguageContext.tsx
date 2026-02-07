import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string | string[];
  isRTL: boolean;
}

const translations = {
  en: {
    // Navigation
    'nav.work': 'Work',
    'nav.services': 'Services',
    'nav.process': 'Process',
    'nav.pricing': 'Pricing',
    'nav.contact': 'Contact',
    'nav.bookCall': 'Book a Call',

    // Hero Section
    'hero.label': 'GROWTH & AUTOMATION PARTNER',
    'hero.headline': 'Growth, built like a system.',
    'hero.subheadline': 'Strategy + systems + execution for founders scaling in MENA.',
    'hero.cta.primary': 'Book a Strategy Call',
    'hero.cta.secondary': 'See How It Works',
    'hero.support': 'Free 20-minute diagnostic. No pitch deck required.',
    'hero.chip': 'MENA-focused · Remote-first · Systems-led',

    // What We Do Section
    'what.label': 'WHAT WE DO',
    'what.headline': 'We partner with founders to build growth systems.',
    'what.body': 'MeshMesh works closely with founders and leadership teams to identify bottlenecks, design scalable systems, and implement solutions that drive measurable revenue growth.',
    'what.point1': 'Work closely with founders and leadership',
    'what.point2': 'Identify growth and operational bottlenecks',
    'what.point3': 'Design scalable systems and playbooks',
    'what.point4': 'Implement, optimize, and iterate',
    'what.point5': 'Stay involved as a long-term partner',

    // How It Works Section
    'how.label': 'HOW IT WORKS',
    'how.headline': 'A simple, proven process.',
    'how.step1.title': 'Audit & Diagnosis',
    'how.step1.desc': 'We map your funnels, operations, and data to identify the highest-impact bottlenecks.',
    'how.step2.title': 'Strategy & Roadmap',
    'how.step2.desc': 'We design a clear execution plan with prioritized initiatives and measurable KPIs.',
    'how.step3.title': 'Build & Operate',
    'how.step3.desc': 'We implement systems, automations, and campaigns—then stay involved to optimize.',
    'how.cta': 'Book a Strategy Call',

    // Who It's For Section
    'who.label': 'WHO IT\'S FOR',
    'who.headline': 'Built for founders ready to scale.',
    'who.ideal.title': 'Ideal for',
    'who.ideal.1': 'Founders with existing revenue and traction',
    'who.ideal.2': 'SMEs scaling operations across MENA',
    'who.ideal.3': 'Startups with product-market fit',
    'who.ideal.4': 'Teams ready to build systems, not chase tactics',
    'who.ideal.5': 'Leaders who want a partner, not a vendor',
    'who.not.title': 'Not for',
    'who.not.1': 'Idea-stage startups without revenue',
    'who.not.2': 'One-off tasks or quick fixes',
    'who.not.3': 'Very small budgets or DIY approaches',
    'who.not.4': 'Businesses looking for traditional agency retainers',

    // Clients Section
    'clients.label': 'SELECTED CLIENTS',
    'clients.headline': 'Companies we\'ve partnered with.',
    'clients.meshmesh.title': 'MeshMesh Consulting Clients',
    'clients.meshmesh.desc': 'Companies partnered with through MeshMesh Consulting.',
    'clients.adham.title': 'Work Led by Adham Mashaly',
    'clients.adham.desc': 'Experience built through projects led by Adham Mashaly across the US and MENA, now operating under MeshMesh Consulting.',

    // Approach Section
    'approach.label': 'OUR APPROACH',
    'approach.headline': 'Systems over chaos. Clarity over noise.',
    'approach.body': 'We believe sustainable growth comes from repeatable systems—not random tactics. We work with a small number of clients, go deep, and focus on what actually moves revenue.',
    'approach.point1.title': 'Close Partnership',
    'approach.point1.desc': 'We work alongside founders, not at arm\'s length. Your success is our success.',
    'approach.point2.title': 'Revenue Impact First',
    'approach.point2.desc': 'Every initiative ties back to measurable business outcomes.',
    'approach.point3.title': 'Systems, Not Chaos',
    'approach.point3.desc': 'We build playbooks, automations, and dashboards your team can run.',
    'approach.point4.title': 'Long-Term Thinking',
    'approach.point4.desc': 'We optimize for sustainable growth, not short-term spikes.',

    // Final CTA Section
    'cta.headline': 'Ready to build your growth system?',
    'cta.body': 'We work best with founders and companies looking for a long-term partner to diagnose, design, and execute growth systems.',
    'cta.button': 'Book a Strategy Call',
    'cta.support': 'Free 20-minute diagnostic. No commitment required.',

    // Footer
    'footer.tagline': 'Growth & Automation Partner',
    'footer.focus': 'MENA-focused',
    'footer.operator': 'Operated by Adham Mashaly',
    'footer.rights': 'All rights reserved.',

    // Language Switcher
    'lang.en': 'English',
    'lang.ar': 'العربية',
  },
  ar: {
    // Navigation
    'nav.work': 'الأعمال',
    'nav.services': 'الخدمات',
    'nav.process': 'الطريقة',
    'nav.pricing': 'الأسعار',
    'nav.contact': 'تواصل',
    'nav.bookCall': 'احجز مكالمة',

    // Hero Section
    'hero.label': 'شريك النمو والأتمتة',
    'hero.headline': 'نظام ينمّي مشروعك.',
    'hero.subheadline': 'استراتيجية + أنظمة + تنفيذ للمؤسسين اللي بيكبروا في MENA.',
    'hero.cta.primary': 'احجز مكالمة استراتيجية',
    'hero.cta.secondary': 'شوف إزاي بنشتغل',
    'hero.support': 'تشخيص مجاني ٢٠ دقيقة. مش محتاج pitch deck.',
    'hero.chip': 'مركزين على MENA · شغل عن بُعد · نظامي',

    // What We Do Section
    'what.label': 'إحنا بنعمل إيه',
    'what.headline': 'بنشتغل مع المؤسسين عشان نبني أنظمة النمو.',
    'what.body': 'مشمش بيشتغل جنب المؤسسين والفرق القيادية عشان نحدد نقاط الاختناق، نصمم أنظمة قابلة للتوسع، وننفذ حلول بتجيب نمو ملموس في الإيرادات.',
    'what.point1': 'شغل وثيق مع المؤسسين والقيادة',
    'what.point2': 'تحديد نقاط الاختناق في النمو والتشغيل',
    'what.point3': 'تصميم أنظمة وكتيبات عمل قابلة للتوسع',
    'what.point4': 'التنفيذ، التحسين، والتكرار',
    'what.point5': 'استمرار الشراكة على المدى الطويل',

    // How It Works Section
    'how.label': 'إزاي بنشتغل',
    'how.headline': 'عملية بسيطة ومختبرة.',
    'how.step1.title': 'التشخيص والفحص',
    'how.step1.desc': 'بنرسم خطوط المشروع، التشغيل، والبيانات عشان نحدد نقاط الاختناق الأعلى تأثير.',
    'how.step2.title': 'الاستراتيجية وخطة العمل',
    'how.step2.desc': 'بنصمم خطة تنفيذ واضحة مع مبادرات مرتبة حسب الأولوية ومؤشرات قياس ملموسة.',
    'how.step3.title': 'البناء والتشغيل',
    'how.step3.desc': 'بننفذ الأنظمة، الأتمتة، والحملات—ونفضل شغالين عشان نحسن الأداء.',
    'how.cta': 'احجز مكالمة استراتيجية',

    // Who It's For Section
    'who.label': 'مناسب لمين',
    'who.headline': 'مبني للمؤسسين اللي جاهزين يكبروا.',
    'who.ideal.title': 'مناسب لـ',
    'who.ideal.1': 'مؤسسين عندهم إيرادات وtraction بالفعل',
    'who.ideal.2': 'شركات SME بتكبر تشغيلها في MENA',
    'who.ideal.3': 'Startups عندهم product-market fit',
    'who.ideal.4': 'فرق جاهزة تبني أنظمة، مش تتبع tactics',
    'who.ideal.5': 'قيادات عايزة شريك، مش مورد',
    'who.not.title': 'مش مناسب لـ',
    'who.not.1': 'Startups في مرحلة الفكرة من غير إيرادات',
    'who.not.2': 'مهام لمرة واحدة أو حلول سريعة',
    'who.not.3': 'ميزانيات صغيرة جداً أو شغل DIY',
    'who.not.4': 'شركات عايزة agency retainers تقليدية',

    // Clients Section
    'clients.label': 'عملاء مختارين',
    'clients.headline': 'شركات اشتغلنا معاها.',
    'clients.meshmesh.title': 'عملاء مشمش كونسلتينج',
    'clients.meshmesh.desc': 'شركات اشتغلنا معاها من خلال مشمش كونسلتينج.',
    'clients.adham.title': 'شغل بقيادة أدهم مشالي',
    'clients.adham.desc': 'خبرة اتبنت من مشاريع قادها أدهم مشالي في أمريكا وMENA، ودلوقتي شغالين تحت مشمش كونسلتينج.',

    // Approach Section
    'approach.label': 'نهجنا',
    'approach.headline': 'أنظمة مش فوضى. وضوح مش ضجيج.',
    'approach.body': 'إحنا مؤمنين إن النمو المستدام بيجي من أنظمة قابلة للتكرار—مش tactics عشوائية. بنشتغل مع عدد قليل من العملاء، بنغوص عميق، ونركز على اللي بيحرك الإيرادات فعلياً.',
    'approach.point1.title': 'شراكة وثيقة',
    'approach.point1.desc': 'بنشتغل جنب المؤسسين، مش من بعيد. نجاحك هو نجاحنا.',
    'approach.point2.title': 'تأثير الإيرادات أولاً',
    'approach.point2.desc': 'كل مبادرة مربوطة بنتائج عملية ملموسة.',
    'approach.point3.title': 'أنظمة، مش فوضى',
    'approach.point3.desc': 'بنبني كتيبات عمل، أتمتة، و dashboards فريقك يقدر يشغلها.',
    'approach.point4.title': 'تفكير طويل المدى',
    'approach.point4.desc': 'بنحسن للنمو المستدام، مش القفزات قصيرة المدى.',

    // Final CTA Section
    'cta.headline': 'جاهز تبني نظام النمو بتاعك؟',
    'cta.body': 'بنشتغل أفضل مع المؤسسين والشركات اللي بدوروا على شريك طويل المدى يشخص، يصمم، وينفذ أنظمة النمو.',
    'cta.button': 'احجز مكالمة استراتيجية',
    'cta.support': 'تشخيص مجاني ٢٠ دقيقة. من غير التزام.',

    // Footer
    'footer.tagline': 'شريك النمو والأتمتة',
    'footer.focus': 'مركزين على MENA',
    'footer.operator': 'بيديره أدهم مشالي',
    'footer.rights': 'جميع الحقوق محفوظة.',

    // Language Switcher
    'lang.en': 'English',
    'lang.ar': 'العربية',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    const saved = localStorage.getItem('meshmesh-language') as Language;
    if (saved && (saved === 'en' || saved === 'ar')) {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('meshmesh-language', lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  };

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string | string[] => {
    const value = translations[language][key as keyof typeof translations.en];
    return value || key;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t,
        isRTL: language === 'ar',
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
