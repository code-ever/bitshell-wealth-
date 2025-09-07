import { useState } from "react";
import DashboardSidebar from "@/components/DashboardSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { LineChart, Brain, Calculator, TrendingUp, DollarSign } from "lucide-react";

const Predictions = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("");
  const [investmentAmount, setInvestmentAmount] = useState("");
  const [timeFrame, setTimeFrame] = useState("");
  
  const plans = [
    { value: "short", label: "Short-Term Plan (0.6% daily)", rate: 0.006 },
    { value: "annual", label: "Annual Plan (0.8% daily)", rate: 0.008 },
    { value: "long", label: "Long-Term Plan (1.0% daily)", rate: 0.01 }
  ];

  const timeFrames = [
    { value: "30", label: "1 Month" },
    { value: "90", label: "3 Months" },
    { value: "180", label: "6 Months" },
    { value: "365", label: "1 Year" },
    { value: "1095", label: "3 Years" }
  ];

  const calculatePrediction = () => {
    if (!selectedPlan || !investmentAmount || !timeFrame) return null;
    
    const plan = plans.find(p => p.value === selectedPlan);
    if (!plan) return null;
    
    const principal = parseFloat(investmentAmount);
    const days = parseInt(timeFrame);
    const dailyRate = plan.rate;
    
    // Simple daily compound interest
    const finalAmount = principal * Math.pow(1 + dailyRate, days);
    const totalProfit = finalAmount - principal;
    const monthlyAverage = totalProfit / (days / 30);
    
    return {
      principal,
      finalAmount,
      totalProfit,
      monthlyAverage,
      dailyProfit: principal * dailyRate,
      roi: ((finalAmount - principal) / principal) * 100
    };
  };

  const prediction = calculatePrediction();

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      
      <div className="lg:ml-20 transition-all duration-300">
        <div className="p-6 lg:p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">
              AI <span className="text-gradient">Predictions</span>
            </h1>
            <p className="text-muted-foreground">
              Predict your potential earnings with our advanced calculation tools
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Calculator */}
            <Card className="card-gradient border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calculator className="w-5 h-5 text-primary" />
                  Investment Calculator
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label htmlFor="plan">Select Investment Plan</Label>
                  <Select value={selectedPlan} onValueChange={setSelectedPlan}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Choose a plan" />
                    </SelectTrigger>
                    <SelectContent>
                      {plans.map((plan) => (
                        <SelectItem key={plan.value} value={plan.value}>
                          {plan.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="amount">Investment Amount (USD)</Label>
                  <Input
                    id="amount"
                    type="number"
                    value={investmentAmount}
                    onChange={(e) => setInvestmentAmount(e.target.value)}
                    placeholder="Enter amount"
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="timeframe">Time Frame</Label>
                  <Select value={timeFrame} onValueChange={setTimeFrame}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select duration" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeFrames.map((frame) => (
                        <SelectItem key={frame.value} value={frame.value}>
                          {frame.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {prediction && (
                  <div className="bg-gradient-primary/10 border border-primary/20 rounded-lg p-6">
                    <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                      <Brain className="w-5 h-5 text-primary" />
                      Prediction Results
                    </h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <div className="text-muted-foreground">Initial Investment</div>
                        <div className="font-bold text-foreground">${prediction.principal.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Final Amount</div>
                        <div className="font-bold text-success">${prediction.finalAmount.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">Total Profit</div>
                        <div className="font-bold text-primary">${prediction.totalProfit.toLocaleString()}</div>
                      </div>
                      <div>
                        <div className="text-muted-foreground">ROI</div>
                        <div className="font-bold text-accent">{prediction.roi.toFixed(1)}%</div>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* AI Insights */}
            <Card className="card-gradient border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-accent" />
                  AI Market Insights
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="p-4 bg-accent/10 border border-accent/20 rounded-lg">
                    <h4 className="font-semibold text-foreground mb-2">Cryptocurrency Mining</h4>
                    <p className="text-sm text-muted-foreground">
                      Current market conditions show strong potential for mining operations with 
                      increased demand and stable energy costs.
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <TrendingUp className="w-4 h-4 text-success" />
                      <span className="text-sm text-success font-medium">Bullish Trend</span>
                    </div>
                  </div>

                  <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                    <h4 className="font-semibold text-foreground mb-2">Oil Shipping</h4>
                    <p className="text-sm text-muted-foreground">
                      Dubai oil shipping routes maintain high profitability due to strategic 
                      geographic positioning and increased global demand.
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <TrendingUp className="w-4 h-4 text-success" />
                      <span className="text-sm text-success font-medium">Strong Performance</span>
                    </div>
                  </div>

                  <div className="p-4 bg-success/10 border border-success/20 rounded-lg">
                    <h4 className="font-semibold text-foreground mb-2">Pharmaceutical Sector</h4>
                    <p className="text-sm text-muted-foreground">
                      Indian pharmaceutical production continues to show robust growth with 
                      expanding global market reach and innovation.
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <TrendingUp className="w-4 h-4 text-success" />
                      <span className="text-sm text-success font-medium">Growth Potential</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* What If Scenarios */}
          <Card className="card-gradient border-border/50 mt-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <LineChart className="w-5 h-5 text-warning" />
                What If Scenarios
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 border border-border/50 rounded-lg">
                  <DollarSign className="w-12 h-12 text-primary mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Conservative Approach</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Start with Short-Term Plan to test the waters
                  </p>
                  <div className="text-2xl font-bold text-primary">$1,200</div>
                  <div className="text-sm text-muted-foreground">Minimum investment</div>
                </div>

                <div className="text-center p-6 border border-primary/30 rounded-lg bg-primary/5">
                  <TrendingUp className="w-12 h-12 text-accent mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Balanced Strategy</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Annual Plan for steady growth and better returns
                  </p>
                  <div className="text-2xl font-bold text-accent">$3,450</div>
                  <div className="text-sm text-muted-foreground">Recommended choice</div>
                </div>

                <div className="text-center p-6 border border-border/50 rounded-lg">
                  <Brain className="w-12 h-12 text-success mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Wealth Building</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Long-Term Plan for maximum returns and exclusive benefits
                  </p>
                  <div className="text-2xl font-bold text-success">$5,600</div>
                  <div className="text-sm text-muted-foreground">Premium tier</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Predictions;