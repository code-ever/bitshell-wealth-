import { useState } from "react";
import DashboardSidebar from "@/components/DashboardSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Clock, CheckCircle, AlertCircle, Star, TreePine, Calendar } from "lucide-react";

const sampleInvestments = [
  {
    id: 1,
    plan: "Annual Plan",
    amount: 3450,
    startDate: "2024-01-15",
    endDate: "2025-01-15",
    status: "active",
    daysRemaining: 145,
    totalDays: 365,
    profit: 825.60,
    dailyReturn: "0.8%"
  }
];

const testimonials = [
  {
    name: "Sarah Johnson",
    country: "United States",
    plan: "Long-Term Plan",
    testimonial: "Bitshell has transformed my financial future. The consistent daily returns have exceeded my expectations.",
    rating: 5,
    image: "/api/placeholder/50/50"
  },
  {
    name: "Marcus Chen", 
    country: "Singapore",
    plan: "Annual Plan",
    testimonial: "Professional service and transparent operations. I've been investing for 8 months and couldn't be happier.",
    rating: 5,
    image: "/api/placeholder/50/50"
  },
  {
    name: "Elena Rodriguez",
    country: "Spain", 
    plan: "Short-Term Plan",
    testimonial: "Perfect for testing the waters. The returns are exactly as promised and the support team is excellent.",
    rating: 5,
    image: "/api/placeholder/50/50"
  }
];

const MonitorBitshell = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-success bg-success/10 border-success/20';
      case 'pending': return 'text-warning bg-warning/10 border-warning/20';
      case 'completed': return 'text-success bg-success/10 border-success/20';
      default: return 'text-muted-foreground bg-muted/10 border-muted/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <AlertCircle className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      
      <div className="lg:ml-20 transition-all duration-300">
        <div className="p-6 lg:p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">
              Monitor Your <span className="text-gradient">Bitshell</span>
            </h1>
            <p className="text-muted-foreground">
              Track your investment progress and performance
            </p>
          </div>

          {/* Investment Tree Branch Display */}
          <Card className="card-gradient border-border/50 mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TreePine className="w-5 h-5 text-success" />
                Investment Tree
              </CardTitle>
            </CardHeader>
            <CardContent>
              {sampleInvestments.length > 0 ? (
                <div className="space-y-6">
                  {sampleInvestments.map((investment) => {
                    const progressPercentage = ((investment.totalDays - investment.daysRemaining) / investment.totalDays) * 100;
                    
                    return (
                      <div key={investment.id} className="border border-border/50 rounded-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h3 className="text-lg font-semibold text-foreground">{investment.plan}</h3>
                            <p className="text-muted-foreground">${investment.amount.toLocaleString()} investment</p>
                          </div>
                          <Badge className={getStatusColor(investment.status)}>
                            {getStatusIcon(investment.status)}
                            <span className="ml-1 capitalize">{investment.status}</span>
                          </Badge>
                        </div>

                        {/* Progress Circle */}
                        <div className="flex items-center gap-6 mb-4">
                          <div className="relative w-24 h-24">
                            <div className="w-24 h-24 rounded-full border-4 border-muted/20 flex items-center justify-center">
                              <div className="text-center">
                                <div className="text-lg font-bold text-primary">
                                  {Math.round(progressPercentage)}%
                                </div>
                                <div className="text-xs text-muted-foreground">Complete</div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="flex-1">
                            <Progress value={progressPercentage} className="h-3 mb-2" />
                            <div className="flex justify-between text-sm text-muted-foreground">
                              <span>{investment.daysRemaining} days remaining</span>
                              <span>{investment.totalDays} total days</span>
                            </div>
                          </div>
                        </div>

                        {/* Investment Details */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                          <div>
                            <div className="text-sm text-muted-foreground">Start Date</div>
                            <div className="font-semibold">{new Date(investment.startDate).toLocaleDateString()}</div>
                          </div>
                          <div>
                            <div className="text-sm text-muted-foreground">End Date</div>
                            <div className="font-semibold">{new Date(investment.endDate).toLocaleDateString()}</div>
                          </div>
                          <div>
                            <div className="text-sm text-muted-foreground">Daily Return</div>
                            <div className="font-semibold text-primary">{investment.dailyReturn}</div>
                          </div>
                          <div>
                            <div className="text-sm text-muted-foreground">Total Profit</div>
                            <div className="font-semibold text-success">${investment.profit.toLocaleString()}</div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="w-24 h-24 mx-auto mb-4 bg-muted/20 rounded-full flex items-center justify-center">
                    <TreePine className="w-12 h-12 text-muted-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">No Active Investments</h3>
                  <p className="text-muted-foreground mb-6">
                    Start your investment journey to see your progress here
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Testimonials */}
          <Card className="card-gradient border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="w-5 h-5 text-warning" />
                Success Stories
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {testimonials.map((testimonial, index) => (
                  <div key={index} className="border border-border/50 rounded-lg p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-gradient-secondary rounded-full flex items-center justify-center">
                        <span className="text-white font-semibold">
                          {testimonial.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <div className="font-semibold text-foreground">{testimonial.name}</div>
                        <div className="text-sm text-muted-foreground">{testimonial.country}</div>
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <Badge variant="secondary" className="text-xs">
                        {testimonial.plan}
                      </Badge>
                    </div>
                    
                    <p className="text-sm text-muted-foreground mb-3">
                      "{testimonial.testimonial}"
                    </p>
                    
                    <div className="flex text-warning">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default MonitorBitshell;