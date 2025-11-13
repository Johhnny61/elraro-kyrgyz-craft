import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Card } from "@/components/ui/card";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface GalleryImage {
  src: string;
  alt: string;
  category: string;
}

const images: GalleryImage[] = [
  { src: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&h=600&fit=crop", alt: "Casual T-shirt", category: "casual" },
  { src: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=800&h=600&fit=crop", alt: "Casual Hoodie", category: "casual" },
  { src: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&h=600&fit=crop", alt: "Business Suit", category: "business" },
  { src: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=800&h=600&fit=crop", alt: "Business Shirt", category: "business" },
  { src: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&h=600&fit=crop", alt: "Sport Wear", category: "sport" },
  { src: "https://images.unsplash.com/photo-1615117950618-9c0d4ff18d40?w=800&h=600&fit=crop", alt: "Sport Uniform", category: "sport" },
  { src: "https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=800&h=600&fit=crop", alt: "Kids Clothing", category: "kids" },
  { src: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc56a?w=800&h=600&fit=crop", alt: "Kids Wear", category: "kids" },
  { src: "https://images.unsplash.com/photo-1484502249930-e1da807099a5?w=800&h=600&fit=crop", alt: "Home Wear", category: "home" },
  { src: "https://images.unsplash.com/photo-1596516109370-29001ec8ec36?w=800&h=600&fit=crop", alt: "Corporate Uniform", category: "corporate" },
];

interface ImageGalleryProps {
  category?: string;
}

export const ImageGallery = ({ category }: ImageGalleryProps) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  
  const filteredImages = category 
    ? images.filter(img => img.category === category)
    : images;

  const openModal = (index: number) => {
    setSelectedIndex(index);
  };

  const closeModal = () => {
    setSelectedIndex(null);
  };

  const goToPrevious = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + filteredImages.length) % filteredImages.length);
    }
  };

  const goToNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % filteredImages.length);
    }
  };

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {filteredImages.map((image, index) => (
          <Card
            key={index}
            className="overflow-hidden cursor-pointer group hover:shadow-xl transition-all hover:-translate-y-1"
            onClick={() => openModal(index)}
          >
            <div className="aspect-[4/3] relative overflow-hidden">
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                loading="lazy"
              />
            </div>
          </Card>
        ))}
      </div>

      <Dialog open={selectedIndex !== null} onOpenChange={closeModal}>
        <DialogContent className="max-w-4xl w-full p-0">
          {selectedIndex !== null && (
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-2 right-2 z-10 bg-background/80 hover:bg-background"
                onClick={closeModal}
              >
                <X className="h-4 w-4" />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-2 top-1/2 -translate-y-1/2 z-10 bg-background/80 hover:bg-background"
                onClick={goToPrevious}
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>
              
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-2 top-1/2 -translate-y-1/2 z-10 bg-background/80 hover:bg-background"
                onClick={goToNext}
              >
                <ChevronRight className="h-6 w-6" />
              </Button>

              <img
                src={filteredImages[selectedIndex].src}
                alt={filteredImages[selectedIndex].alt}
                className="w-full h-auto"
              />
              
              <div className="p-4 text-center">
                <p className="text-sm text-muted-foreground">
                  {selectedIndex + 1} / {filteredImages.length}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};
