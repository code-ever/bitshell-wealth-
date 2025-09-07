import { Card, CardContent } from "@/components/ui/card";
import { Target, Eye, Heart, TrendingUp, Users, Shield } from "lucide-react";

const MissionVisionSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our <span className="text-gradient">Mission & Vision</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Building a better financial future for individuals and communities worldwide through innovative investment solutions
          </p>
        </div>

        {/* Mission & Vision Cards */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Mission */}
          <Card className="card-gradient border-border/50 hover:border-primary/30 transition-all duration-300 group">
            <CardContent className="p-8">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-4 rounded-xl bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                  <Target className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-3xl font-bold text-foreground">Our Mission</h3>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <Heart className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Help individuals rise above financial crisis</h4>
                    <p className="text-muted-foreground">Empowering people to overcome economic challenges through strategic investments and financial education.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Shield className="w-6 h-6 text-success mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Provide secure and profitable investment opportunities</h4>
                    <p className="text-muted-foreground">Offering diversified investment solutions across multiple high-growth sectors with consistent returns.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Heart className="w-6 h-6 text-warning mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Empower peace of mind through wealth creation</h4>
                    <p className="text-muted-foreground">Building financial security that allows our investors to focus on what matters most in life.</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vision */}
          <Card className="card-gradient border-border/50 hover:border-primary/30 transition-all duration-300 group">
            <CardContent className="p-8">
              <div className="flex items-center gap-4 mb-8">
                <div className="p-4 rounded-xl bg-accent/10 group-hover:bg-accent/20 transition-colors duration-300">
                  <Eye className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-3xl font-bold text-foreground">Our Vision</h3>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <TrendingUp className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Become the world's most trusted shell investment company</h4>
                    <p className="text-muted-foreground">Setting the global standard for transparent, secure, and profitable investment solutions.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Users className="w-6 h-6 text-success mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Transform ordinary investors into global wealth leaders</h4>
                    <p className="text-muted-foreground">Providing the tools, knowledge, and opportunities for sustainable wealth building and financial independence.</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <Users className="w-6 h-6 text-accent mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Build a strong community of financially independent people worldwide</h4>
                    <p className="text-muted-foreground">Creating a global network of successful investors who support and inspire each other's growth.</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Stats Section */}
        <div className="text-center">
          <h3 className="text-3xl font-bold mb-8 text-foreground">Building Success Together</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">2019</div>
              <div className="text-muted-foreground">Founded</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-accent mb-2">10K+</div>
              <div className="text-muted-foreground">Global Investors</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-success mb-2">$50M+</div>
              <div className="text-muted-foreground">Total Invested</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-warning mb-2">3</div>
              <div className="text-muted-foreground">Industry Sectors</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MissionVisionSection;