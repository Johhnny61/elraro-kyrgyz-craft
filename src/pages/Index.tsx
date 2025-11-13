import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MessageCircle, Menu, X, Check, Scissors, Shirt, Users, Award, Clock, Package, Mail, Phone, MapPin } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LanguageToggle } from "@/components/LanguageToggle";
import { ImageGallery } from "@/components/ImageGallery";
import { ContactForm } from "@/components/ContactForm";

const Index = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  const navItems = [
    { key: 'nav.about', id: 'about' },
    { key: 'nav.catalog', id: 'catalog' },
    { key: 'nav.advantages', id: 'advantages' },
    { key: 'nav.stages', id: 'stages' },
    { key: 'nav.contacts', id: 'contacts' },
  ];

  const catalogItems = [
    { titleKey: "catalog.casual", icon: Shirt, descKey: "catalog.casual.desc", category: "casual" },
    { titleKey: "catalog.business", icon: Users, descKey: "catalog.business.desc", category: "business" },
    { titleKey: "catalog.sport", icon: Award, descKey: "catalog.sport.desc", category: "sport" },
    { titleKey: "catalog.kids", icon: Package, descKey: "catalog.kids.desc", category: "kids" },
    { titleKey: "catalog.home", icon: Scissors, descKey: "catalog.home.desc", category: "home" },
    { titleKey: "catalog.corporate", icon: Clock, descKey: "catalog.corporate.desc", category: "corporate" },
  ];

  const advantages = [
    { titleKey: "advantages.quality", descKey: "advantages.quality.desc" },
    { titleKey: "advantages.equipment", descKey: "advantages.equipment.desc" },
    { titleKey: "advantages.team", descKey: "advantages.team.desc" },
    { titleKey: "advantages.flexible", descKey: "advantages.flexible.desc" },
    { titleKey: "advantages.fast", descKey: "advantages.fast.desc" },
    { titleKey: "advantages.price", descKey: "advantages.price.desc" },
    { titleKey: "advantages.fullcycle", descKey: "advantages.fullcycle.desc" },
    { titleKey: "advantages.support", descKey: "advantages.support.desc" },
  ];

  const stages = [
    { num: "01", titleKey: "stages.consultation", descKey: "stages.consultation.desc" },
    { num: "02", titleKey: "stages.development", descKey: "stages.development.desc" },
    { num: "03", titleKey: "stages.approval", descKey: "stages.approval.desc" },
    { num: "04", titleKey: "stages.production", descKey: "stages.production.desc" },
    { num: "05", titleKey: "stages.packaging", descKey: "stages.packaging.desc" },
    { num: "06", titleKey: "stages.delivery", descKey: "stages.delivery.desc" },
  ];

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      {/* Header */}
      <header className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
        <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            El Raro
          </h1>
          
          <div className="hidden md:flex gap-8 items-center">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="text-foreground/80 hover:text-primary transition-colors"
              >
                {t(item.key)}
              </button>
            ))}
            <ThemeToggle />
            <LanguageToggle />
          </div>

          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <LanguageToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </nav>

        {isMenuOpen && (
          <div className="md:hidden bg-background border-b border-border animate-fade-in">
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-left text-foreground/80 hover:text-primary transition-colors"
                >
                  {t(item.key)}
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="container mx-auto">
          <div className={`text-center max-w-4xl mx-auto transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
            <h2 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent animate-fade-in">
              {t('hero.title')}
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              {t('hero.subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: "0.4s" }}>
              <Button size="lg" className="text-lg" onClick={() => scrollToSection("contacts")}>
                {t('hero.cta')}
              </Button>
              <Button size="lg" variant="outline" className="text-lg" onClick={() => scrollToSection("catalog")}>
                {t('hero.catalog')}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-muted/30 animate-fade-in">
        <div className="container mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">{t('about.title')}</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-left">
              <h3 className="text-3xl font-semibold mb-6">{t('about.heading')}</h3>
              <p className="text-lg text-muted-foreground mb-4">{t('about.text1')}</p>
              <p className="text-lg text-muted-foreground mb-4">{t('about.text2')}</p>
              <p className="text-lg text-muted-foreground">{t('about.text3')}</p>
            </div>
            <div className="grid grid-cols-2 gap-4 animate-fade-in-right">
              <Card className="p-6 text-center hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="text-4xl font-bold text-primary mb-2">10+</div>
                <div className="text-muted-foreground">{t('about.years')}</div>
              </Card>
              <Card className="p-6 text-center hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="text-4xl font-bold text-primary mb-2">500+</div>
                <div className="text-muted-foreground">{t('about.projects')}</div>
              </Card>
              <Card className="p-6 text-center hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="text-4xl font-bold text-primary mb-2">50+</div>
                <div className="text-muted-foreground">{t('about.specialists')}</div>
              </Card>
              <Card className="p-6 text-center hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="text-4xl font-bold text-primary mb-2">98%</div>
                <div className="text-muted-foreground">{t('about.clients')}</div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Section */}
      <section id="catalog" className="py-20 px-4 animate-fade-in">
        <div className="container mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">{t('catalog.title')}</h2>
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {catalogItems.map((item, idx) => (
              <Card 
                key={idx} 
                className="p-8 text-center hover:shadow-xl transition-all hover:-translate-y-2 animate-scale-in group cursor-pointer"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                  <item.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{t(item.titleKey)}</h3>
                <p className="text-muted-foreground">{t(item.descKey)}</p>
              </Card>
            ))}
          </div>
          <ImageGallery />
        </div>
      </section>

      {/* Why Us Section */}
      <section id="advantages" className="py-20 px-4 bg-muted/30 animate-fade-in">
        <div className="container mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">{t('advantages.title')}</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((item, idx) => (
              <Card 
                key={idx} 
                className="p-6 hover:shadow-xl transition-all hover:-translate-y-2 animate-fade-in"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="flex items-start gap-3 mb-3">
                  <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <h3 className="text-lg font-semibold">{t(item.titleKey)}</h3>
                </div>
                <p className="text-muted-foreground">{t(item.descKey)}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Work Process Section */}
      <section id="stages" className="py-20 px-4 animate-fade-in">
        <div className="container mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">{t('stages.title')}</h2>
          <div className="max-w-4xl mx-auto">
            {stages.map((step, idx) => (
              <div 
                key={idx} 
                className="flex gap-6 mb-8 animate-fade-in-left group"
                style={{ animationDelay: `${idx * 0.15}s` }}
              >
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-2xl font-bold text-primary-foreground group-hover:scale-110 transition-transform">
                    {step.num}
                  </div>
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="text-2xl font-semibold mb-2">{t(step.titleKey)}</h3>
                  <p className="text-lg text-muted-foreground">{t(step.descKey)}</p>
                  {idx < 5 && <div className="w-0.5 h-12 bg-gradient-to-b from-primary to-transparent ml-8 mt-4" />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contacts" className="py-20 px-4 bg-muted/30 animate-fade-in">
        <div className="container mx-auto">
          <ContactForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div className="animate-fade-in">
              <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                El Raro
              </h3>
              <p className="text-secondary-foreground/80 mb-4">
                {t('footer.title')}
              </p>
            </div>
            
            <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <h4 className="text-xl font-semibold mb-6">{t('footer.contacts')}</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <div>+996 XXX XXX XXX</div>
                    <div className="text-sm text-secondary-foreground/70">{t('footer.schedule')}</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>info@elraro.kg</div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>г. Бишкек, Кыргызстан</div>
                </div>
              </div>
            </div>

            <div className="animate-fade-in" style={{ animationDelay: "0.4s" }}>
              <h4 className="text-xl font-semibold mb-6">{t('footer.quicklinks')}</h4>
              <div className="space-y-3">
                {navItems.slice(0, 4).map((item) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="block text-secondary-foreground/80 hover:text-primary transition-colors"
                  >
                    {t(item.key)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-secondary-foreground/20 pt-8 text-center text-secondary-foreground/70">
            <p>{t('footer.rights')}</p>
          </div>
        </div>
      </footer>

      {/* Floating Feedback Button */}
      <a
        href="https://wa.me/996XXXXXXXXX"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl transition-all hover:scale-110 animate-float z-50 group"
      >
        <MessageCircle className="w-8 h-8 text-primary-foreground group-hover:scale-110 transition-transform" />
      </a>
    </div>
  );
};

export default Index;
