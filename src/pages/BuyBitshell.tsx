import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Clock, TrendingUp, Star, Bitcoin, Coins, CheckCircle, ShoppingCart } from "lucide-react";
import { toast } from "sonner";

const investmentPlans = [
  {
    name: "Short-Term Plan",
    duration: "2–6 months",
    minInvestment: 1200,
    dailyReturn: "0.6%",
    icon: Clock,
    color: "text-warning",
    bgColor: "bg-warning/10",
    borderColor: "border-warning/30",
    popular: false
  },
  {
    name: "Annual Plan", 
    duration: "12 months",
    minInvestment: 3450,
    dailyReturn: "0.8%",
    icon: TrendingUp,
    color: "text-accent",
    bgColor: "bg-accent/10",
    borderColor: "border-accent/30",
    popular: true
  },
  {
    name: "Long-Term Plan",
    duration: "3 years",
    minInvestment: 5600,
    dailyReturn: "1.0%",
    icon: Star,
    color: "text-success",
    bgColor: "bg-success/10",
    borderColor: "border-success/30",
    popular: false
  }
];

const cryptocurrencies = [
  { code: "BTC", name: "Bitcoin", icon: Bitcoin, rate: 0.000023 },
  { code: "ETH", name: "Ethereum", icon: Coins, rate: 0.00037 },
  { code: "BNB", name: "Binance Coin", icon: Bitcoin, rate: 0.0041 }
];

const BuyBitshell = () => {
  const [selectedPlan, setSelectedPlan] = useState<any>(null);
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const [amount, setAmount] = useState("");
  const [selectedCrypto, setSelectedCrypto] = useState("");

  const handlePlanSelect = (plan: any) => {
    setSelectedPlan(plan);
    setAmount(plan.minInvestment.toString());
    setPaymentDialogOpen(true);
  };

  const convertAmount = () => {
    if (!selectedCrypto || !amount) return 0;
    const crypto = cryptocurrencies.find(c => c.code === selectedCrypto);
    return crypto ? parseFloat(amount) * crypto.rate : 0;
  };

  const handlePaymentSubmit = () => {
    if (!amount || !selectedCrypto) {
      toast.error("Please fill in all required fields");
      return;
    }
    
    toast.success("Your investment request has been received!");
    setPaymentDialogOpen(false);
    setSelectedPlan(null);
    setAmount("");
    setSelectedCrypto("");
  };

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
            <ShoppingCart className="h-8 w-8 text-primary" />
            Buy <span className="text-gradient">Bitshell</span>
          </h1>
          <p className="text-muted-foreground">
            Choose your investment plan and start building wealth today
          </p>
        </div>

        {/* Investment Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {investmentPlans.map((plan, index) => {
            const IconComponent = plan.icon;
            return (
              <Card 
                key={index} 
                className={`card-gradient border-2 ${plan.borderColor} hover:border-primary/50 transition-all duration-300 group cursor-pointer relative`}
                onClick={() => handlePlanSelect(plan)}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-gradient-primary text-background">
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${plan.bgColor} mb-3 group-hover:scale-110 transition-transform duration-300 mx-auto`}>
                    <IconComponent className={`w-8 h-8 ${plan.color}`} />
                  </div>
                  <CardTitle className="text-xl">{plan.name}</CardTitle>
                  <p className="text-sm text-muted-foreground">{plan.duration}</p>
                </CardHeader>

                <CardContent className="text-center space-y-3">
                  <div className="space-y-1">
                    <div className="text-xs text-muted-foreground">Minimum Investment</div>
                    <div className="text-2xl font-bold text-primary">
                      ${plan.minInvestment.toLocaleString()}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="text-xs text-muted-foreground">Daily Return</div>
                    <div className={`text-xl font-bold ${plan.color}`}>
                      {plan.dailyReturn}
                    </div>
                  </div>

                  <Button 
                    variant="outline" 
                    size="sm"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300"
                  >
                    Select Plan
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Payment Dialog */}
      <Dialog open={paymentDialogOpen} onOpenChange={setPaymentDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Complete Your Investment</DialogTitle>
          </DialogHeader>
          
          {selectedPlan && (
            <div className="space-y-6">
              {/* Plan Summary */}
              <div className="bg-muted/30 p-4 rounded-lg">
                <h3 className="font-semibold mb-2">{selectedPlan.name}</h3>
                <div className="text-sm text-muted-foreground space-y-1">
                  <div>Duration: {selectedPlan.duration}</div>
                  <div>Daily Return: {selectedPlan.dailyReturn}</div>
                </div>
              </div>

              {/* Amount Input */}
              <div>
                <Label htmlFor="amount">Investment Amount (USD)</Label>
                <Input
                  id="amount"
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  min={selectedPlan.minInvestment}
                  placeholder={`Minimum $${selectedPlan.minInvestment}`}
                  className="mt-1"
                />
              </div>

              {/* Cryptocurrency Selection */}
              <div>
                <Label>Select Cryptocurrency</Label>
                <Select value={selectedCrypto} onValueChange={setSelectedCrypto}>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Choose payment method" />
                  </SelectTrigger>
                  <SelectContent>
                    {cryptocurrencies.map((crypto) => {
                      const IconComponent = crypto.icon;
                      return (
                        <SelectItem key={crypto.code} value={crypto.code}>
                          <div className="flex items-center gap-2">
                            <IconComponent className="w-4 h-4" />
                            <span>{crypto.name} ({crypto.code})</span>
                          </div>
                        </SelectItem>
                      );
                    })}
                  </SelectContent>
                </Select>
              </div>

              {/* Converted Amount */}
              {selectedCrypto && amount && (
                <div className="bg-accent/10 p-3 rounded-lg">
                  <div className="text-center">
                    <div className="text-sm text-muted-foreground mb-1">Amount to send:</div>
                    <div className="text-lg font-bold text-accent">
                      {convertAmount().toFixed(8)} {selectedCrypto}
                    </div>
                    <div className="text-xs text-muted-foreground mt-2">
                      Wallet: 1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa
                    </div>
                  </div>
                </div>
              )}

              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => setPaymentDialogOpen(false)}
                >
                  Cancel
                </Button>
                <Button 
                  variant="hero" 
                  className="flex-1"
                  onClick={handlePaymentSubmit}
                  disabled={!selectedCrypto || !amount}
                >
                  Complete
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
};

export default BuyBitshell;