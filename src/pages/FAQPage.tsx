import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { HelpCircle, Shield, DollarSign, Clock, Users, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import heroFaqImage from "@/assets/hero-faq.jpg";

const faqCategories = [
  {
    category: "Getting Started",
    icon: HelpCircle,
    color: "text-primary",
    bgColor: "bg-primary/10",
    questions: [
      {
        q: "What is Bitshell?",
        a: "Bitshell is a United States-registered shell company that partners with world-leading industries across cryptocurrency mining, Dubai oil shipping, and Indian pharmaceutical production to help individuals achieve financial independence through strategic investments."
      },
      {
        q: "How do I get started with Bitshell?",
        a: "Getting started is simple: 1) Register for a free account, 2) Choose your preferred investment plan, 3) Make payment using Bitcoin, Ethereum, or BNB, 4) Watch your profits grow daily in your dashboard."
      },
      {
        q: "What are the minimum investment amounts?",
        a: "Our minimum investments are: Short-Term Plan (2-6 months) - $1,200, Annual Plan (12 months) - $3,450, Long-Term Plan (3 years) - $5,600. The longer you invest, the higher your daily returns."
      },
      {
        q: "Which payment methods do you accept?",
        a: "We accept three major cryptocurrencies: Bitcoin (BTC), Ethereum (ETH), and Binance Coin (BNB). These provide secure, fast, and globally accessible payment options for all our investors."
      }
    ]
  },
  {
    category: "Safety & Security",
    icon: Shield,
    color: "text-success",
    bgColor: "bg-success/10",
    questions: [
      {
        q: "Is Bitshell safe and legitimate?",
        a: "Yes, Bitshell is a registered U.S. company backed by international partners across three strong, established industries. We operate with full regulatory compliance and maintain transparent business practices with our investors."
      },
      {
        q: "How is my investment protected?",
        a: "Your investment is protected through our diversified portfolio across three stable sectors (crypto mining, oil shipping, pharmaceutical production), regulatory compliance, secure payment processing, and transparent reporting systems."
      },
      {
        q: "What happens if I lose my account access?",
        a: "Our support team can help you recover your account through verification processes. We recommend enabling two-factor authentication and keeping your login credentials secure. Contact our 24/7 support for immediate assistance."
      },
      {
        q: "Are my personal details secure?",
        a: "Yes, we use industry-standard encryption and security protocols to protect all personal and financial information. We never share your data with third parties and comply with international data protection regulations."
      }
    ]
  },
  {
    category: "Profits & Returns",
    icon: TrendingUp,
    color: "text-accent",
    bgColor: "bg-accent/10",
    questions: [
      {
        q: "How do I track my profits?",
        a: "Simply log in to your dashboard where your profit updates every 24 hours. You'll see real-time progress on your investment, daily return calculations, and detailed analytics of your portfolio performance."
      },
      {
        q: "How are daily profits calculated?",
        a: "Daily profits are calculated based on the combined performance of our three investment sectors: 40% from cryptocurrency mining, 35% from Dubai oil shipping, and 25% from Indian pharmaceutical production. Returns are updated every 24 hours."
      },
      {
        q: "When do I receive my profits?",
        a: "Profits are calculated and credited to your account daily. You can track them in real-time through your dashboard. Actual withdrawals are available at the end of your chosen investment period (maturity)."
      },
      {
        q: "What are the expected return rates?",
        a: "Our return rates are: Short-Term Plan (0.6% daily), Annual Plan (0.8% daily), Long-Term Plan (1.0% daily). These rates are based on the performance of our diversified investment portfolio."
      }
    ]
  },
  {
    category: "Withdrawals & Reinvestment",
    icon: DollarSign,
    color: "text-warning",
    bgColor: "bg-warning/10",
    questions: [
      {
        q: "Can I reinvest after maturity?",
        a: "Yes! Once your plan matures, you have the option to withdraw your earnings or reinvest them to maximize your growth through compound returns. Many investors choose to reinvest for greater long-term wealth building."
      },
      {
        q: "How do withdrawals work?",
        a: "At maturity, you can request withdrawal of your initial investment plus all accumulated profits. Withdrawals are processed within 24-48 hours and sent to your preferred cryptocurrency wallet."
      },
      {
        q: "Are there any withdrawal fees?",
        a: "We maintain transparent fee structures with minimal processing fees for withdrawals. All fees are clearly disclosed before you complete any transaction, ensuring no hidden costs."
      },
      {
        q: "Can I withdraw before maturity?",
        a: "Our investment plans are designed for specific terms to maximize returns. Early withdrawal options may be available under special circumstances - contact our support team to discuss your specific situation."
      }
    ]
  },
  {
    category: "Long-term Benefits",
    icon: Users,
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
    questions: [
      {
        q: "What happens if I stay for 3 years?",
        a: "Investors who complete our 3-year Long-Term Plan automatically become Higher Bitshell Holders with exclusive membership benefits including premium profit rates, priority support, advanced analytics, and access to special investment opportunities."
      },
      {
        q: "What are Higher Bitshell Holder benefits?",
        a: "Higher Bitshell Holders enjoy premium daily returns (1.0%), exclusive investment opportunities, priority customer support, advanced portfolio analytics, early access to new plans, and membership in our elite investor community."
      },
      {
        q: "Can I upgrade my plan?",
        a: "Yes, you can upgrade to a higher plan during your investment period. Contact our support team to discuss upgrade options and any applicable terms. Upgrades may require additional investment to meet minimum requirements."
      },
      {
        q: "Do you offer referral programs?",
        a: "Yes, we offer a comprehensive referral program where you can earn bonuses for inviting friends and family. Our multi-level rewards system provides ongoing earning opportunities when your referrals also invest with Bitshell."
      }
    ]
  }
];

const FAQPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="relative mb-16">
            <div className="absolute inset-0 rounded-3xl overflow-hidden">
              <img 
                src={heroFaqImage} 
                alt="Customer Support and FAQ" 
                className="w-full h-full object-cover opacity-50"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/60"></div>
            </div>
            
            <div className="relative text-center py-24">
              <Badge className="mb-4 bg-primary/10 text-primary border-primary/20">
                Frequently Asked Questions
              </Badge>
              <h1 className="text-3xl md:text-4xl font-bold mb-6">
                Got <span className="text-gradient">Questions?</span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
                Find answers to the most common questions about Bitshell investments, 
                security, profits, and how our platform works.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="hero" size="lg" asChild>
                  <Link to="/support">Contact Support</Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/register">Start Investing</Link>
                </Button>
              </div>
            </div>
          </div>

          {/* FAQ Categories */}
          <div className="space-y-12">
            {faqCategories.map((category, categoryIndex) => {
              const IconComponent = category.icon;
              
              return (
                <Card key={categoryIndex} className="card-gradient border-border/50">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-3 text-2xl">
                      <div className={`p-3 rounded-full ${category.bgColor}`}>
                        <IconComponent className={`w-6 h-6 ${category.color}`} />
                      </div>
                      {category.category}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Accordion type="single" collapsible className="space-y-4">
                      {category.questions.map((faq, faqIndex) => (
                        <AccordionItem 
                          key={faqIndex} 
                          value={`item-${categoryIndex}-${faqIndex}`}
                          className="border border-border/20 rounded-lg px-4"
                        >
                          <AccordionTrigger className="text-left hover:no-underline">
                            <span className="font-semibold">{faq.q}</span>
                          </AccordionTrigger>
                          <AccordionContent className="text-muted-foreground pt-2 pb-4">
                            {faq.a}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Quick Stats */}
          <div className="mt-16 mb-16">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                <span className="text-gradient">Key Numbers</span>
              </h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <Card className="card-gradient border-border/50 text-center">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                  <div className="text-muted-foreground">Customer Support</div>
                </CardContent>
              </Card>
              
              <Card className="card-gradient border-border/50 text-center">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-accent mb-2">3</div>
                  <div className="text-muted-foreground">Investment Sectors</div>
                </CardContent>
              </Card>
              
              <Card className="card-gradient border-border/50 text-center">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-success mb-2">10K+</div>
                  <div className="text-muted-foreground">Happy Investors</div>
                </CardContent>
              </Card>
              
              <Card className="card-gradient border-border/50 text-center">
                <CardContent className="p-6">
                  <div className="text-3xl font-bold text-warning mb-2">1hr</div>
                  <div className="text-muted-foreground">Payment Validation</div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Still have questions */}
          <Card className="card-gradient border-border/50 text-center">
            <CardContent className="p-12">
              <div className="max-w-2xl mx-auto">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <HelpCircle className="w-8 h-8 text-primary" />
                </div>
                <h2 className="text-3xl font-bold mb-4">
                  Still Have <span className="text-gradient">Questions?</span>
                </h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Our support team is available 24/7 to help you with any questions 
                  about investments, accounts, or platform features.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button variant="hero" size="lg" asChild>
                    <Link to="/support">
                      Contact Support
                    </Link>
                  </Button>
                  <Button variant="outline" size="lg" asChild>
                    <Link to="/register">
                      Start Investing
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default FAQPage;