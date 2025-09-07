import { Card, CardContent } from "@/components/ui/card";
import { ShoppingCart, CreditCard, BarChart3, Wallet } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: ShoppingCart,
    title: "Buy your preferred Bitshell package",
    description: "Choose from our three investment plans based on your timeline and financial goals. Each plan offers competitive daily returns.",
    color: "text-primary",
    bgColor: "bg-primary/10"
  },
  {
    step: "02", 
    icon: CreditCard,
    title: "Choose a payment option",
    description: "Pay securely using Bitcoin, Ethereum, or BNB. Our system supports all major cryptocurrencies for your convenience.",
    color: "text-accent",
    bgColor: "bg-accent/10"
  },
  {
    step: "03",
    icon: BarChart3,
    title: "Watch your profit grow daily",
    description: "Monitor your investment performance in real-time through your personalized dashboard. Profits are calculated and updated every 24 hours.",
    color: "text-success",
    bgColor: "bg-success/10"
  },
  {
    step: "04",
    icon: Wallet,
    title: "Withdraw or reinvest",
    description: "At maturity, choose to withdraw your earnings or reinvest for even bigger returns. Become a Higher Bitshell Holder with exclusive benefits.",
    color: "text-warning",
    bgColor: "bg-warning/10"
  }
];

const HowItWorksSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            How <span className="text-gradient">Bitshell</span> Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Your profits are generated from our multi-sector investments and updated every 24 hours
          </p>
        </div>

        {/* Steps */}
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const IconComponent = step.icon;
              return (
                <div key={index} className="relative">
                  {/* Connector Line */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute top-16 left-full w-full h-0.5 bg-gradient-to-r from-primary/50 to-transparent z-0" />
                  )}
                  
                  <Card className="card-gradient border-border/50 hover:border-primary/30 transition-all duration-300 group relative z-10">
                    <CardContent className="p-8 text-center">
                      {/* Step Number */}
                      <div className="text-6xl font-bold text-primary/20 absolute top-4 right-4">
                        {step.step}
                      </div>
                      
                      {/* Icon */}
                      <div className={`inline-flex items-center justify-center w-20 h-20 rounded-full ${step.bgColor} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className={`w-10 h-10 ${step.color}`} />
                      </div>
                      
                      {/* Content */}
                      <h3 className="text-xl font-bold mb-4 text-foreground leading-tight">
                        {step.title}
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {step.description}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <div className="text-center mt-16">
            <div className="card-gradient p-8 rounded-2xl max-w-2xl mx-auto">
              <h3 className="text-2xl font-bold mb-4 text-foreground">
                Ready to Start Building Wealth?
              </h3>
              <p className="text-muted-foreground mb-6">
                Join thousands of investors who are already growing their wealth with Bitshell's proven investment strategy.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">24/7</div>
                  <div className="text-sm text-muted-foreground">Profit Updates</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">3</div>
                  <div className="text-sm text-muted-foreground">Investment Sectors</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-success">10K+</div>
                  <div className="text-sm text-muted-foreground">Satisfied Investors</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;