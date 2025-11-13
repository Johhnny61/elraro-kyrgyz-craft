import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MessageCircle, Menu, X, Check, Scissors, Shirt, Users, Award, Clock, Package, Mail, Phone, MapPin } from "lucide-react";

const Index = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
        <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            El Raro
          </h1>
          
          <div className="hidden md:flex gap-8">
            {["О нас", "Каталог", "Преимущества", "Этапы", "Контакты"].map((item, idx) => (
              <button
                key={idx}
                onClick={() => scrollToSection(item.toLowerCase().replace(" ", "-"))}
                className="text-foreground/80 hover:text-primary transition-colors"
              >
                {item}
              </button>
            ))}
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X /> : <Menu />}
          </Button>
        </nav>

        {isMenuOpen && (
          <div className="md:hidden bg-background border-b border-border animate-fade-in">
            <div className="container mx-auto px-4 py-4 flex flex-col gap-4">
              {["О нас", "Каталог", "Преимущества", "Этапы", "Контакты"].map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => scrollToSection(item.toLowerCase().replace(" ", "-"))}
                  className="text-left text-foreground/80 hover:text-primary transition-colors"
                >
                  {item}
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
              Швейное производство премиум-класса
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              El Raro - ваш надежный партнер в создании качественной одежды в Кыргызстане
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: "0.4s" }}>
              <Button size="lg" className="text-lg" onClick={() => scrollToSection("контакты")}>
                Начать сотрудничество
              </Button>
              <Button size="lg" variant="outline" className="text-lg" onClick={() => scrollToSection("каталог")}>
                Наш каталог
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="о-нас" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 animate-fade-in">О нас</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in-left">
              <h3 className="text-3xl font-semibold mb-6">El Raro - качество и надежность</h3>
              <p className="text-lg text-muted-foreground mb-4">
                Мы - современное швейное производство, специализирующееся на создании высококачественной одежды для брендов и ритейлеров.
              </p>
              <p className="text-lg text-muted-foreground mb-4">
                Наша команда профессионалов использует передовые технологии и качественные материалы для создания продукции, которая радует наших клиентов.
              </p>
              <p className="text-lg text-muted-foreground">
                С нами вы получаете не просто исполнителя, а настоящего партнера, который заботится о вашем успехе.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 animate-fade-in-right">
              <Card className="p-6 text-center hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="text-4xl font-bold text-primary mb-2">10+</div>
                <div className="text-muted-foreground">Лет опыта</div>
              </Card>
              <Card className="p-6 text-center hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="text-4xl font-bold text-primary mb-2">500+</div>
                <div className="text-muted-foreground">Проектов</div>
              </Card>
              <Card className="p-6 text-center hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="text-4xl font-bold text-primary mb-2">50+</div>
                <div className="text-muted-foreground">Специалистов</div>
              </Card>
              <Card className="p-6 text-center hover:shadow-lg transition-all hover:-translate-y-1">
                <div className="text-4xl font-bold text-primary mb-2">98%</div>
                <div className="text-muted-foreground">Довольных клиентов</div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Section */}
      <section id="каталог" className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 animate-fade-in">Наш каталог</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Повседневная одежда", icon: Shirt, desc: "Футболки, джинсы, толстовки" },
              { title: "Деловая одежда", icon: Users, desc: "Костюмы, рубашки, платья" },
              { title: "Спортивная одежда", icon: Award, desc: "Спортивные костюмы, униформа" },
              { title: "Детская одежда", icon: Package, desc: "Одежда для детей всех возрастов" },
              { title: "Домашняя одежда", icon: Scissors, desc: "Пижамы, халаты, домашние костюмы" },
              { title: "Корпоративная одежда", icon: Clock, desc: "Униформа для компаний" },
            ].map((item, idx) => (
              <Card 
                key={idx} 
                className="p-8 text-center hover:shadow-xl transition-all hover:-translate-y-2 animate-scale-in group cursor-pointer"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                  <item.icon className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section id="преимущества" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 animate-fade-in">Почему выбирают нас?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Высокое качество", desc: "Строгий контроль на всех этапах производства" },
              { title: "Современное оборудование", desc: "Новейшие технологии шитья и обработки" },
              { title: "Опытная команда", desc: "Профессионалы с многолетним опытом" },
              { title: "Гибкие условия", desc: "Индивидуальный подход к каждому клиенту" },
              { title: "Быстрые сроки", desc: "Соблюдение договоренностей по срокам" },
              { title: "Конкурентные цены", desc: "Оптимальное соотношение цены и качества" },
              { title: "Полный цикл", desc: "От разработки до упаковки готовой продукции" },
              { title: "Поддержка 24/7", desc: "Всегда на связи для решения ваших вопросов" },
            ].map((item, idx) => (
              <Card 
                key={idx} 
                className="p-6 hover:shadow-xl transition-all hover:-translate-y-2 animate-fade-in"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="flex items-start gap-3 mb-3">
                  <Check className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                </div>
                <p className="text-muted-foreground">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Work Process Section */}
      <section id="этапы" className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 animate-fade-in">Этапы работы</h2>
          <div className="max-w-4xl mx-auto">
            {[
              { num: "01", title: "Консультация", desc: "Обсуждаем ваши потребности и задачи" },
              { num: "02", title: "Разработка", desc: "Создаем лекала и образцы" },
              { num: "03", title: "Согласование", desc: "Утверждаем финальный вариант" },
              { num: "04", title: "Производство", desc: "Шьем партию с контролем качества" },
              { num: "05", title: "Упаковка", desc: "Подготавливаем продукцию к отправке" },
              { num: "06", title: "Доставка", desc: "Доставляем готовую продукцию" },
            ].map((step, idx) => (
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
                  <h3 className="text-2xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-lg text-muted-foreground">{step.desc}</p>
                  {idx < 5 && <div className="w-0.5 h-12 bg-gradient-to-b from-primary to-transparent ml-8 mt-4" />}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="контакты" className="bg-secondary text-secondary-foreground py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div className="animate-fade-in">
              <h3 className="text-2xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                El Raro
              </h3>
              <p className="text-secondary-foreground/80 mb-4">
                Швейное производство премиум-класса в Кыргызстане
              </p>
            </div>
            
            <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <h4 className="text-xl font-semibold mb-6">Контакты</h4>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <div>+996 XXX XXX XXX</div>
                    <div className="text-sm text-secondary-foreground/70">Пн-Пт: 9:00 - 18:00</div>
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
              <h4 className="text-xl font-semibold mb-6">Быстрые ссылки</h4>
              <div className="space-y-3">
                {["О нас", "Каталог", "Преимущества", "Этапы"].map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => scrollToSection(item.toLowerCase().replace(" ", "-"))}
                    className="block text-secondary-foreground/80 hover:text-primary transition-colors"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-secondary-foreground/20 pt-8 text-center text-secondary-foreground/70">
            <p>© 2024 El Raro. Все права защищены.</p>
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
