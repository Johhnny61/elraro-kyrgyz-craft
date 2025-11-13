import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

export const LanguageToggle = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => setLanguage(language === 'ru' ? 'en' : 'ru')}
      className="font-medium"
    >
      {language === 'ru' ? 'EN' : 'RU'}
    </Button>
  );
};
