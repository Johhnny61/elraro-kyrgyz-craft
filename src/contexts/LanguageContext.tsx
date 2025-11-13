import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'ru' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  ru: {
    // Header
    'nav.about': 'О нас',
    'nav.catalog': 'Каталог',
    'nav.advantages': 'Преимущества',
    'nav.stages': 'Этапы',
    'nav.contacts': 'Контакты',
    
    // Hero
    'hero.title': 'Швейное производство премиум-класса',
    'hero.subtitle': 'El Raro - ваш надежный партнер в создании качественной одежды в Кыргызстане',
    'hero.cta': 'Начать сотрудничество',
    'hero.catalog': 'Наш каталог',
    
    // About
    'about.title': 'О нас',
    'about.heading': 'El Raro - качество и надежность',
    'about.text1': 'Мы - современное швейное производство, специализирующееся на создании высококачественной одежды для брендов и ритейлеров.',
    'about.text2': 'Наша команда профессионалов использует передовые технологии и качественные материалы для создания продукции, которая радует наших клиентов.',
    'about.text3': 'С нами вы получаете не просто исполнителя, а настоящего партнера, который заботится о вашем успехе.',
    'about.years': 'Лет опыта',
    'about.projects': 'Проектов',
    'about.specialists': 'Специалистов',
    'about.clients': 'Довольных клиентов',
    
    // Catalog
    'catalog.title': 'Наш каталог',
    'catalog.casual': 'Повседневная одежда',
    'catalog.casual.desc': 'Футболки, джинсы, толстовки',
    'catalog.business': 'Деловая одежда',
    'catalog.business.desc': 'Костюмы, рубашки, платья',
    'catalog.sport': 'Спортивная одежда',
    'catalog.sport.desc': 'Спортивные костюмы, униформа',
    'catalog.kids': 'Детская одежда',
    'catalog.kids.desc': 'Одежда для детей всех возрастов',
    'catalog.home': 'Домашняя одежда',
    'catalog.home.desc': 'Пижамы, халаты, домашние костюмы',
    'catalog.corporate': 'Корпоративная одежда',
    'catalog.corporate.desc': 'Униформа для компаний',
    
    // Advantages
    'advantages.title': 'Почему выбирают нас?',
    'advantages.quality': 'Высокое качество',
    'advantages.quality.desc': 'Строгий контроль на всех этапах производства',
    'advantages.equipment': 'Современное оборудование',
    'advantages.equipment.desc': 'Новейшие технологии шитья и обработки',
    'advantages.team': 'Опытная команда',
    'advantages.team.desc': 'Профессионалы с многолетним опытом',
    'advantages.flexible': 'Гибкие условия',
    'advantages.flexible.desc': 'Индивидуальный подход к каждому клиенту',
    'advantages.fast': 'Быстрые сроки',
    'advantages.fast.desc': 'Соблюдение договоренностей по срокам',
    'advantages.price': 'Конкурентные цены',
    'advantages.price.desc': 'Оптимальное соотношение цены и качества',
    'advantages.fullcycle': 'Полный цикл',
    'advantages.fullcycle.desc': 'От разработки до упаковки готовой продукции',
    'advantages.support': 'Поддержка 24/7',
    'advantages.support.desc': 'Всегда на связи для решения ваших вопросов',
    
    // Stages
    'stages.title': 'Этапы работы',
    'stages.consultation': 'Консультация',
    'stages.consultation.desc': 'Обсуждаем ваши потребности и задачи',
    'stages.development': 'Разработка',
    'stages.development.desc': 'Создаем лекала и образцы',
    'stages.approval': 'Согласование',
    'stages.approval.desc': 'Утверждаем финальный вариант',
    'stages.production': 'Производство',
    'stages.production.desc': 'Шьем партию с контролем качества',
    'stages.packaging': 'Упаковка',
    'stages.packaging.desc': 'Подготавливаем продукцию к отправке',
    'stages.delivery': 'Доставка',
    'stages.delivery.desc': 'Доставляем готовую продукцию',
    
    // Contact Form
    'contact.title': 'Свяжитесь с нами',
    'contact.name': 'Имя',
    'contact.phone': 'Телефон',
    'contact.email': 'Email',
    'contact.message': 'Сообщение',
    'contact.submit': 'Отправить',
    'contact.success': 'Спасибо! Мы свяжемся с вами в ближайшее время.',
    
    // Footer
    'footer.title': 'Швейное производство премиум-класса в Кыргызстане',
    'footer.contacts': 'Контакты',
    'footer.schedule': 'Пн-Пт: 9:00 - 18:00',
    'footer.quicklinks': 'Быстрые ссылки',
    'footer.rights': '© 2024 El Raro. Все права защищены.',
  },
  en: {
    // Header
    'nav.about': 'About Us',
    'nav.catalog': 'Catalog',
    'nav.advantages': 'Advantages',
    'nav.stages': 'Process',
    'nav.contacts': 'Contacts',
    
    // Hero
    'hero.title': 'Premium Sewing Production',
    'hero.subtitle': 'El Raro - your reliable partner in creating quality clothing in Kyrgyzstan',
    'hero.cta': 'Start Cooperation',
    'hero.catalog': 'Our Catalog',
    
    // About
    'about.title': 'About Us',
    'about.heading': 'El Raro - quality and reliability',
    'about.text1': 'We are a modern sewing production specializing in creating high-quality clothing for brands and retailers.',
    'about.text2': 'Our team of professionals uses advanced technologies and quality materials to create products that delight our customers.',
    'about.text3': 'With us, you get not just a contractor, but a true partner who cares about your success.',
    'about.years': 'Years of Experience',
    'about.projects': 'Projects',
    'about.specialists': 'Specialists',
    'about.clients': 'Satisfied Clients',
    
    // Catalog
    'catalog.title': 'Our Catalog',
    'catalog.casual': 'Casual Wear',
    'catalog.casual.desc': 'T-shirts, jeans, hoodies',
    'catalog.business': 'Business Wear',
    'catalog.business.desc': 'Suits, shirts, dresses',
    'catalog.sport': 'Sportswear',
    'catalog.sport.desc': 'Sports suits, uniforms',
    'catalog.kids': 'Children\'s Clothing',
    'catalog.kids.desc': 'Clothing for children of all ages',
    'catalog.home': 'Homewear',
    'catalog.home.desc': 'Pajamas, robes, home suits',
    'catalog.corporate': 'Corporate Clothing',
    'catalog.corporate.desc': 'Uniforms for companies',
    
    // Advantages
    'advantages.title': 'Why Choose Us?',
    'advantages.quality': 'High Quality',
    'advantages.quality.desc': 'Strict control at all production stages',
    'advantages.equipment': 'Modern Equipment',
    'advantages.equipment.desc': 'Latest sewing and processing technologies',
    'advantages.team': 'Experienced Team',
    'advantages.team.desc': 'Professionals with years of experience',
    'advantages.flexible': 'Flexible Terms',
    'advantages.flexible.desc': 'Individual approach to each client',
    'advantages.fast': 'Fast Delivery',
    'advantages.fast.desc': 'Meeting agreed deadlines',
    'advantages.price': 'Competitive Prices',
    'advantages.price.desc': 'Optimal price-quality ratio',
    'advantages.fullcycle': 'Full Cycle',
    'advantages.fullcycle.desc': 'From development to packaging of finished products',
    'advantages.support': '24/7 Support',
    'advantages.support.desc': 'Always available to solve your questions',
    
    // Stages
    'stages.title': 'Work Process',
    'stages.consultation': 'Consultation',
    'stages.consultation.desc': 'Discuss your needs and tasks',
    'stages.development': 'Development',
    'stages.development.desc': 'Create patterns and samples',
    'stages.approval': 'Approval',
    'stages.approval.desc': 'Approve the final version',
    'stages.production': 'Production',
    'stages.production.desc': 'Sew batch with quality control',
    'stages.packaging': 'Packaging',
    'stages.packaging.desc': 'Prepare products for shipment',
    'stages.delivery': 'Delivery',
    'stages.delivery.desc': 'Deliver finished products',
    
    // Contact Form
    'contact.title': 'Contact Us',
    'contact.name': 'Name',
    'contact.phone': 'Phone',
    'contact.email': 'Email',
    'contact.message': 'Message',
    'contact.submit': 'Submit',
    'contact.success': 'Thank you! We will contact you soon.',
    
    // Footer
    'footer.title': 'Premium sewing production in Kyrgyzstan',
    'footer.contacts': 'Contacts',
    'footer.schedule': 'Mon-Fri: 9:00 - 18:00',
    'footer.quicklinks': 'Quick Links',
    'footer.rights': '© 2024 El Raro. All rights reserved.',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved === 'en' || saved === 'ru') ? saved : 'ru';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
};
