import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, TrendingUp, Shield, Star } from "lucide-react";
import { Link } from "react-router-dom";

const investmentPlans = [
  {
    name: "Short-Term Plan",
    duration: "2–6 months",
    minInvestment: "USD 1,200",
    dailyReturn: "0.6%",
    icon: Clock,
    color: "text-warning",
    bgColor: "bg-warning/10"
  },
  {
    name: "Annual Plan", 
    duration: "12 months",
    minInvestment: "USD 3,450",
    dailyReturn: "0.8%",
    icon: TrendingUp,
    color: "text-accent",
    bgColor: "bg-accent/10"
  },
  {
    name: "Long-Term Plan",
    duration: "3 years",
    minInvestment: "USD 5,600", 
    dailyReturn: "1.0%",
    icon: Star,
    color: "text-success",
    bgColor: "bg-success/10"
  }
];

const AboutSection = () => {
  return (
    <section className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 text-primary bg-primary/10">
            <Shield className="w-4 h-4 mr-2" />
            US Registered Company
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About <span className="text-gradient">Bitshell</span>
          </h2>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto">
          <div className="card-gradient p-8 md:p-12 rounded-2xl mb-12">
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
              Bitshell is a <span className="text-primary font-semibold">United States–registered shell company</span> partnering 
              with world-leading industries to help individuals achieve financial independence, even in times of global crisis.
            </p>
            
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
              Our unique investment structure combines <span className="text-warning font-semibold">crypto mining</span>, 
              <span className="text-accent font-semibold"> oil shipping</span>, and 
              <span className="text-success font-semibold"> pharma production</span> to create sustainable profit growth for our investors.
            </p>

            <div className="bg-gradient-primary/10 border border-primary/20 rounded-xl p-6 text-center">
              <p className="text-xl font-semibold text-foreground mb-2">
                The longer you invest, the higher your rewards.
              </p>
              <p className="text-muted-foreground">
                Build lasting wealth with our tiered investment approach
              </p>
            </div>
          </div>

          {/* Investment Plans */}
          <div className="mb-12">
            <h3 className="text-3xl font-bold text-center mb-8 text-foreground">
              Flexible Investment Plans
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {investmentPlans.map((plan, index) => {
                const IconComponent = plan.icon;
                return (
                  <Card key={index} className="card-gradient border-border/50 hover:border-primary/30 transition-all duration-300 group">
                    <CardContent className="p-6 text-center">
                      <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${plan.bgColor} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className={`w-8 h-8 ${plan.color}`} />
                      </div>
                      <h4 className="text-xl font-bold mb-2 text-foreground">{plan.name}</h4>
                      <p className="text-muted-foreground mb-4">{plan.duration}</p>
                      <div className="space-y-2">
                        <div className="text-sm text-muted-foreground">From</div>
                        <div className="text-2xl font-bold text-primary">{plan.minInvestment}</div>
                        <div className="text-sm text-muted-foreground">with</div>
                        <div className={`text-xl font-bold ${plan.color}`}>{plan.dailyReturn} daily return</div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <Button 
              variant="hero" 
              size="lg" 
              className="text-lg px-8 py-4 h-auto"
              asChild
            >
              <Link to="/dashboard">
                Start Your Investment Journey
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;