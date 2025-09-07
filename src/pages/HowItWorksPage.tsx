import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShoppingCart, CreditCard, TrendingUp, Repeat, Bitcoin, DollarSign, Clock, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import heroHowItWorksImage from "@/assets/hero-how-it-works.jpg";

const steps = [
  {
    step: 1,
    icon: ShoppingCart,
    title: "Buy your preferred Bitshell package",
    description: "Choose from our three investment plans based on your financial goals and risk tolerance. Each plan offers different duration and return rates.",
    details: [
      "Short-Term Plan: 2-6 months, 0.6% daily",
      "Annual Plan: 12 months, 0.8% daily", 
      "Long-Term Plan: 3 years, 1.0% daily"
    ]
  },
  {
    step: 2,
    icon: CreditCard,
    title: "Choose a payment option",
    description: "Select from our supported cryptocurrencies for secure and fast transactions. We accept the most popular digital currencies.",
    details: [
      "Bitcoin (BTC) - Most popular choice",
      "Ethereum (ETH) - Fast transactions",
      "Binance Coin (BNB) - Lower fees"
    ]
  },
  {
    step: 3,
    icon: TrendingUp,
    title: "Watch your profit grow daily",
    description: "Monitor your investment performance in real-time through your personal dashboard. Profits are calculated and updated every 24 hours.",
    details: [
      "Real-time profit tracking",
      "Daily return notifications",
      "Performance analytics and charts"
    ]
  },
  {
    step: 4,
    icon: Repeat,
    title: "Withdraw or reinvest for bigger returns",
    description: "At maturity, choose to withdraw your earnings or reinvest to compound your returns. Long-term investors get premium benefits.",
    details: [
      "Flexible withdrawal options",
      "Compound interest opportunities",
      "Higher Bitshell Holder benefits for 3-year plans"
    ]
  }
];

const HowItWorksPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="relative mb-16">
            <div className="absolute inset-0 rounded-3xl overflow-hidden">
              <img 
                src={heroHowItWorksImage} 
                alt="Investment Process Overview" 
                className="w-full h-full object-cover opacity-50"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/60"></div>
            </div>
            
            <div className="relative text-center py-24">
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
                How Bitshell Works
              </Badge>
              <h1 className="text-3xl md:text-4xl font-bold mb-6">
                Start Investing in <span className="text-gradient">4 Simple Steps</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
                Your profits are generated from our multi-sector investments across cryptocurrency mining, 
                Dubai oil shipping, and Indian pharmaceutical production, updated every 24 hours.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="hero" size="lg" asChild>
                  <Link to="/register">Start Now</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/about">Learn About Us</Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Steps */}
          <div className="space-y-16 mb-16">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              const isEven = index % 2 === 1;
              
              return (
                <div key={step.step} className={`flex flex-col ${isEven ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12`}>
                  {/* Content */}
                  <div className="flex-1 space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-xl font-bold text-primary">{step.step}</span>
                      </div>
                      <Badge variant="secondary">Step {step.step}</Badge>
                    </div>
                    
                    <h2 className="text-3xl md:text-4xl font-bold">{step.title}</h2>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                    
                    <div className="space-y-3">
                      {step.details.map((detail, detailIndex) => (
                        <div key={detailIndex} className="flex items-center gap-3">
                          <CheckCircle className="w-5 h-5 text-success" />
                          <span className="text-muted-foreground">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Visual */}
                  <div className="flex-1 max-w-md">
                    <Card className="card-gradient border-border/50 text-center p-8">
                      <div className="w-24 h-24 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-6">
                        <IconComponent className="w-12 h-12 text-background" />
                      </div>
                      <h3 className="text-xl font-bold mb-2">Step {step.step}</h3>
                      <p className="text-muted-foreground">{step.title}</p>
                    </Card>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Investment Flow */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                <span className="text-gradient">Investment Flow</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                Understanding how your money works across our three investment sectors
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="card-gradient border-border/50">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Bitcoin className="w-8 h-8 text-warning" />
                  </div>
                  <CardTitle>Cryptocurrency Mining</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-muted-foreground mb-4">
                    40% of your investment goes to advanced cryptocurrency mining operations 
                    with state-of-the-art hardware and strategic partnerships.
                  </p>
                  <div className="text-2xl font-bold text-warning">40%</div>
                </CardContent>
              </Card>

              <Card className="card-gradient border-border/50">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-8 h-8 text-accent" />
                  </div>
                  <CardTitle>Dubai Oil Shipping</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-muted-foreground mb-4">
                    35% is invested in Dubai's lucrative oil shipping industry through 
                    strategic partnerships with major maritime trade companies.
                  </p>
                  <div className="text-2xl font-bold text-accent">35%</div>
                </CardContent>
              </Card>

              <Card className="card-gradient border-border/50">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <DollarSign className="w-8 h-8 text-success" />
                  </div>
                  <CardTitle>Indian Pharma</CardTitle>
                </CardHeader>
                <CardContent className="text-center">
                  <p className="text-muted-foreground mb-4">
                    25% is allocated to India's booming pharmaceutical sector, 
                    capitalizing on healthcare growth and global medicine demand.
                  </p>
                  <div className="text-2xl font-bold text-success">25%</div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Profit Generation */}
          <div className="mb-16">
            <Card className="card-gradient border-border/50">
              <CardHeader className="text-center">
                <CardTitle className="flex items-center justify-center gap-2 text-2xl">
                  <Clock className="w-6 h-6 text-primary" />
                  Daily Profit Generation
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="text-center text-lg text-muted-foreground">
                  Your daily profits are calculated every 24 hours based on the performance of our three investment sectors.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold">How Profits Are Calculated:</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-success" />
                        <span>Mining rewards from crypto operations</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-success" />
                        <span>Shipping contract profits from Dubai</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-success" />
                        <span>Pharmaceutical production returns</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-success" />
                        <span>Combined daily return rate applied</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-xl font-bold">When You Get Paid:</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <Clock className="w-5 h-5 text-primary" />
                        <span>Profits updated every 24 hours</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Clock className="w-5 h-5 text-primary" />
                        <span>Real-time dashboard updates</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Clock className="w-5 h-5 text-primary" />
                        <span>Compounded returns for reinvestment</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <Clock className="w-5 h-5 text-primary" />
                        <span>Withdrawal available at maturity</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Call to Action */}
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to <span className="text-gradient">Start Investing?</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of investors who are already building wealth with Bitshell. 
              Start with as little as $1,200 and watch your money grow daily.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg" asChild>
                <Link to="/register">
                  Start Investing Now
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/login">
                  Login to Dashboard
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default HowItWorksPage;