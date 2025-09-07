import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Bitcoin, Ship, Pill, TrendingUp, Shield } from "lucide-react";

const carouselSlides = [
  {
    id: 1,
    icon: Bitcoin,
    title: "Cryptocurrency Mining",
    description: "Advanced mining operations with state-of-the-art hardware delivering consistent returns through strategic crypto mining partnerships.",
    gradient: "from-orange-500 to-yellow-500",
    stats: "Mining since 2019"
  },
  {
    id: 2,
    icon: Ship,
    title: "Dubai Oil Shipping",
    description: "Strategic partnerships in Dubai's oil shipping industry, leveraging one of the world's most lucrative maritime trade routes.",
    gradient: "from-blue-500 to-cyan-500",
    stats: "50+ Ship Partners"
  },
  {
    id: 3,
    icon: Pill,
    title: "Indian Pharma Production",
    description: "Investment in India's booming pharmaceutical sector, capitalizing on healthcare growth and global demand for generic medicines.",
    gradient: "from-green-500 to-emerald-500",
    stats: "Healthcare Growth"
  },
  {
    id: 4,
    icon: TrendingUp,
    title: "Daily Profit Tools",
    description: "Advanced crypto-financial tools and analytics providing daily profit opportunities through automated trading and market analysis.",
    gradient: "from-purple-500 to-pink-500",
    stats: "0.6-1.0% Daily"
  },
  {
    id: 5,
    icon: Shield,
    title: "Secured Partnerships",
    description: "Long-term wealth building through secured partnerships with industry leaders across multiple sectors for sustainable growth.",
    gradient: "from-indigo-500 to-blue-500",
    stats: "3-Year Plans"
  }
];

const FeaturesCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselSlides.length) % carouselSlides.length);
  };

  return (
    <section className="py-20 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-gradient">Investment Opportunities</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Diversified portfolio across three high-growth sectors delivering consistent returns
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto">
          {/* Main Carousel */}
          <div className="relative h-96 md:h-80 overflow-hidden rounded-2xl">
            {carouselSlides.map((slide, index) => {
              const IconComponent = slide.icon;
              return (
                <div
                  key={slide.id}
                  className={`absolute inset-0 transition-all duration-700 transform ${
                    index === currentSlide 
                      ? 'translate-x-0 opacity-100' 
                      : index < currentSlide 
                        ? '-translate-x-full opacity-0' 
                        : 'translate-x-full opacity-0'
                  }`}
                >
                  <div className="card-gradient h-full p-8 md:p-12 flex flex-col md:flex-row items-center justify-between">
                    <div className="flex-1 text-center md:text-left mb-8 md:mb-0">
                      <div className="inline-flex items-center gap-3 mb-6">
                        <div className={`p-3 rounded-lg bg-gradient-to-r ${slide.gradient}`}>
                          <IconComponent className="w-8 h-8 text-white" />
                        </div>
                        <span className="text-sm text-primary font-semibold">{slide.stats}</span>
                      </div>
                      <h3 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
                        {slide.title}
                      </h3>
                      <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
                        {slide.description}
                      </p>
                    </div>
                    <div className="w-full md:w-1/3 flex justify-center">
                      <div className={`w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-r ${slide.gradient} flex items-center justify-center animate-float`}>
                        <IconComponent className="w-16 h-16 md:w-20 md:h-20 text-white" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Navigation Buttons */}
          <Button
            variant="outline"
            size="icon"
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-card/80 backdrop-blur border-border/50"
            onClick={prevSlide}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-card/80 backdrop-blur border-border/50"
            onClick={nextSlide}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>

          {/* Dots Indicator */}
          <div className="flex justify-center mt-8 gap-2">
            {carouselSlides.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-primary w-8' 
                    : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                }`}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesCarousel;