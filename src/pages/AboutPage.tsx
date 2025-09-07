import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Shield, Globe, TrendingUp, Users, Award, CheckCircle, Target, Heart, Lightbulb } from "lucide-react";
import { Link } from "react-router-dom";
import heroAboutImage from "@/assets/hero-about.jpg";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="relative mb-16">
            <div className="absolute inset-0 rounded-3xl overflow-hidden">
              <img 
                src={heroAboutImage} 
                alt="Bitshell Professional Services" 
                className="w-full h-full object-cover opacity-20"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/60"></div>
            </div>
            
            <div className="relative text-center py-24">
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
                About Bitshell
              </Badge>
              <h1 className="text-4xl md:text-6xl font-bold mb-6">
                Building Wealth, <span className="text-gradient">Building Peace</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
                Bitshell is a United States-registered shell company partnering with world-leading 
                industries to help individuals achieve financial independence, even in times of global crisis.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="hero" size="lg" asChild>
                  <Link to="/register">Start Your Journey</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/how-it-works">Learn How It Works</Link>
                </Button>
              </div>
            </div>
          </div>

          {/* Company Overview */}
          <div className="mb-16">
            <Card className="card-gradient border-border/50">
              <CardContent className="p-12">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <h2 className="text-3xl font-bold mb-6">
                      <span className="text-gradient">Who We Are</span>
                    </h2>
                    <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                      Founded with the vision of democratizing wealth creation, Bitshell operates as a strategic 
                      investment platform that leverages partnerships across three of the world's most lucrative 
                      and stable industries: cryptocurrency mining, Dubai oil shipping, and Indian pharmaceutical production.
                    </p>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      Our unique approach combines traditional investment wisdom with modern technology, 
                      creating a diversified portfolio that generates consistent daily returns for our investors 
                      while maintaining the highest standards of security and transparency.
                    </p>
                  </div>
                  <div className="space-y-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                        <Shield className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">U.S. Registered Company</h3>
                        <p className="text-sm text-muted-foreground">Fully compliant and regulated</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                        <Globe className="w-6 h-6 text-accent" />
                      </div>
                      <div>
                        <h3 className="font-semibold">Global Partnerships</h3>
                        <p className="text-sm text-muted-foreground">Strategic alliances worldwide</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center">
                        <TrendingUp className="w-6 h-6 text-success" />
                      </div>
                      <div>
                        <h3 className="font-semibold">Proven Track Record</h3>
                        <p className="text-sm text-muted-foreground">Consistent returns since 2019</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Mission & Vision */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            <Card className="card-gradient border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="w-6 h-6 text-primary" />
                  Our Mission
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>Help individuals rise above financial crisis</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>Provide secure and profitable investment opportunities</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-success" />
                  <span>Empower peace of mind through wealth creation</span>
                </div>
              </CardContent>
            </Card>

            <Card className="card-gradient border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="w-6 h-6 text-accent" />
                  Our Vision
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent" />
                  <span>Become the world's most trusted shell investment company</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent" />
                  <span>Transform ordinary investors into global wealth leaders</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-accent" />
                  <span>Build a strong community of financially independent people worldwide</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Investment Structure */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Our <span className="text-gradient">Investment Structure</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Our unique investment structure combines three high-growth sectors to create 
                sustainable profit growth for our investors.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="card-gradient border-border/50 text-center">
                <CardHeader>
                  <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <TrendingUp className="w-8 h-8 text-warning" />
                  </div>
                  <CardTitle>Cryptocurrency Mining</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Advanced mining operations with state-of-the-art hardware delivering 
                    consistent returns through strategic crypto mining partnerships.
                  </p>
                  <Badge variant="secondary">Since 2019</Badge>
                </CardContent>
              </Card>

              <Card className="card-gradient border-border/50 text-center">
                <CardHeader>
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Globe className="w-8 h-8 text-accent" />
                  </div>
                  <CardTitle>Dubai Oil Shipping</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Strategic partnerships in Dubai's oil shipping industry, leveraging one of 
                    the world's most lucrative maritime trade routes.
                  </p>
                  <Badge variant="secondary">50+ Ship Partners</Badge>
                </CardContent>
              </Card>

              <Card className="card-gradient border-border/50 text-center">
                <CardHeader>
                  <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="w-8 h-8 text-success" />
                  </div>
                  <CardTitle>Indian Pharma Production</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Investment in India's booming pharmaceutical sector, capitalizing on 
                    healthcare growth and global demand for generic medicines.
                  </p>
                  <Badge variant="secondary">Healthcare Growth</Badge>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Investment Plans */}
          <div className="mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                <span className="text-gradient">Investment Plans</span>
              </h2>
              <p className="text-lg text-muted-foreground">
                We offer three flexible investment plans tailored to your goals. 
                <strong> The longer you invest, the higher your rewards.</strong>
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="card-gradient border-border/50">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl text-warning">Short-Term Plan</CardTitle>
                  <p className="text-muted-foreground">2–6 months</p>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <div className="text-3xl font-bold text-primary">From USD 1,200</div>
                  <div className="text-xl font-semibold text-warning">0.6% daily return</div>
                  <p className="text-sm text-muted-foreground">
                    Perfect for beginners looking to test the waters with lower risk and shorter commitment.
                  </p>
                </CardContent>
              </Card>

              <Card className="card-gradient border-2 border-accent/50 relative">
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <Badge className="bg-gradient-primary text-background">Most Popular</Badge>
                </div>
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl text-accent">Annual Plan</CardTitle>
                  <p className="text-muted-foreground">12 months</p>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <div className="text-3xl font-bold text-primary">From USD 3,450</div>
                  <div className="text-xl font-semibold text-accent">0.8% daily return</div>
                  <p className="text-sm text-muted-foreground">
                    Balanced approach with moderate commitment and excellent returns for steady growth.
                  </p>
                </CardContent>
              </Card>

              <Card className="card-gradient border-border/50">
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl text-success">Long-Term Plan</CardTitle>
                  <p className="text-muted-foreground">3 years</p>
                </CardHeader>
                <CardContent className="text-center space-y-4">
                  <div className="text-3xl font-bold text-primary">From USD 5,600</div>
                  <div className="text-xl font-semibold text-success">1.0% daily return</div>
                  <p className="text-sm text-muted-foreground">
                    Maximum returns for serious investors. Automatically become a Higher Bitshell Holder.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Stats */}
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-12">
              Trusted by <span className="text-gradient">Thousands</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">10,000+</div>
                <div className="text-muted-foreground">Active Investors</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent mb-2">$50M+</div>
                <div className="text-muted-foreground">Total Invested</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-success mb-2">0.6-1.0%</div>
                <div className="text-muted-foreground">Daily Returns</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-warning mb-2">3</div>
                <div className="text-muted-foreground">Investment Sectors</div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;