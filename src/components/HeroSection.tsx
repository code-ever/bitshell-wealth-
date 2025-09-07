import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import cryptoHeroImg from "@/assets/hero-crypto-mining.jpg";
import pharmaHeroImg from "@/assets/hero-pharma.jpg";
import oilHeroImg from "@/assets/hero-oil-shipping.jpg";
import financialHeroImg from "@/assets/hero-financial.jpg";

const carouselImages = [
  {
    id: 1,
    src: cryptoHeroImg,
    title: "Advanced Cryptocurrency Mining",
    description: "State-of-the-art mining operations delivering consistent returns"
  },
  {
    id: 2,
    src: oilHeroImg,
    title: "Dubai Oil Shipping Excellence", 
    description: "Strategic partnerships in lucrative maritime trade routes"
  },
  {
    id: 3,
    src: pharmaHeroImg,
    title: "Indian Pharmaceutical Growth",
    description: "Investment in India's booming healthcare sector"
  },
  {
    id: 4,
    src: financialHeroImg,
    title: "Professional Investment Management",
    description: "Advanced financial tools for maximum profit optimization"
  }
];

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + carouselImages.length) % carouselImages.length);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Carousel */}
      <div className="absolute inset-0">
        {carouselImages.map((image, index) => (
          <div
            key={image.id}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={image.src}
              alt={image.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-background/90" />
          </div>
        ))}
      </div>

      {/* Carousel Navigation */}
      <Button
        variant="outline"
        size="icon"
        className="absolute left-8 top-1/2 transform -translate-y-1/2 bg-card/20 backdrop-blur border-border/30 hover:bg-card/40 z-20"
        onClick={prevSlide}
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
      <Button
        variant="outline"
        size="icon"
        className="absolute right-8 top-1/2 transform -translate-y-1/2 bg-card/20 backdrop-blur border-border/30 hover:bg-card/40 z-20"
        onClick={nextSlide}
      >
        <ChevronRight className="h-4 w-4" />
      </Button>

      {/* Background glow effects */}
      <div className="absolute inset-0 z-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse-slow" />
      </div>

      <div className="container mx-auto px-4 text-center relative z-20">
        <div className="max-w-4xl mx-auto animate-fade-in">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-card/30 backdrop-blur border border-border/50 rounded-full px-6 py-2 mb-8">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium">Trusted by 10,000+ Investors</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            <span className="text-gradient">Bitshell</span>
            <br />
            <span className="text-2xl md:text-3xl font-medium text-muted-foreground">
              Building Wealth, Building Peace
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
            Smart investments in cryptocurrency mining, Dubai oil shipping, and Indian pharmaceutical production.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button 
              variant="hero" 
              size="lg" 
              className="group text-lg px-8 py-4 h-auto"
              asChild
            >
              <Link to="/register">
                <Sparkles className="w-5 h-5 mr-2" />
                Get Started
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            
            <Button 
              variant="outline" 
              size="lg" 
              className="text-lg px-8 py-4 h-auto border-accent/50 text-accent hover:bg-accent/10"
              asChild
            >
              <Link to="/login">
                Login
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary mb-2">0.6-1.0%</div>
              <div className="text-sm text-muted-foreground">Daily Returns</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent mb-2">10K+</div>
              <div className="text-sm text-muted-foreground">Active Investors</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-success mb-2">$50M+</div>
              <div className="text-sm text-muted-foreground">Total Invested</div>
            </div>
          </div>
        </div>
      </div>

      {/* Carousel Indicators */}
      <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 flex gap-2 z-20">
        {carouselImages.map((_, index) => (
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

      {/* Scroll indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 animate-bounce z-20">
        <div className="w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;