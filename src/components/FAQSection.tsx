import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronDown, Shield, BarChart3, RefreshCw, Crown } from "lucide-react";

const faqs = [
  {
    question: "Is Bitshell safe?",
    answer: "Yes, we are a registered U.S. company backed by international partners across three strong industries. Our operations comply with all regulatory requirements and we maintain transparency in all our investment activities.",
    icon: Shield
  },
  {
    question: "How do I track my profits?",
    answer: "Simply log in to your dashboard. Your profit updates every 24 hours and you'll see real-time progress on your investment. Our advanced analytics provide detailed insights into your portfolio performance.",
    icon: BarChart3
  },
  {
    question: "Can I reinvest after maturity?",
    answer: "Yes! Once your plan matures, you can withdraw or reinvest to maximize your growth. Reinvesting allows you to compound your returns and accelerate your wealth building journey.",
    icon: RefreshCw
  },
  {
    question: "What happens if I stay for 3 years?",
    answer: "You'll automatically become a Higher Bitshell Holder with exclusive membership benefits and premium profit rates. This includes priority customer support, exclusive investment opportunities, and enhanced returns.",
    icon: Crown
  }
];

const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-card/30">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Frequently Asked <span className="text-gradient">Questions</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get answers to common questions about Bitshell investments and our platform
          </p>
        </div>

        {/* FAQ Items */}
        <div className="max-w-4xl mx-auto space-y-6">
          {faqs.map((faq, index) => {
            const IconComponent = faq.icon;
            const isOpen = openIndex === index;
            
            return (
              <Card key={index} className="card-gradient border-border/50 hover:border-primary/30 transition-all duration-300">
                <CardContent className="p-0">
                  <button
                    className="w-full p-6 text-left flex items-center justify-between hover:bg-muted/5 transition-colors duration-300"
                    onClick={() => toggleFAQ(index)}
                  >
                    <div className="flex items-center gap-4">
                      <div className="p-2 rounded-lg bg-primary/10">
                        <IconComponent className="w-6 h-6 text-primary" />
                      </div>
                      <h3 className="text-xl font-semibold text-foreground">
                        {faq.question}
                      </h3>
                    </div>
                    <ChevronDown 
                      className={`w-6 h-6 text-muted-foreground transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`} 
                    />
                  </button>
                  
                  <div className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}>
                    <div className="px-6 pb-6">
                      <div className="pl-14">
                        <p className="text-muted-foreground leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Contact CTA */}
        <div className="text-center mt-16">
          <div className="card-gradient p-8 rounded-2xl max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4 text-foreground">
              Still have questions?
            </h3>
            <p className="text-muted-foreground mb-6">
              Our support team is available 24/7 to help you with any inquiries about your investments.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Live Support</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-accent">&lt;1hr</div>
                <div className="text-sm text-muted-foreground">Response Time</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;