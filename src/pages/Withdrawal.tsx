import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Download, Wallet, Clock, AlertCircle } from "lucide-react";
import { toast } from "sonner";

const withdrawalMethods = [
  { id: "bank", name: "Bank Transfer", fee: "1.5%", processingTime: "1-3 business days" },
  { id: "crypto", name: "Cryptocurrency", fee: "0.5%", processingTime: "10-60 minutes" },
  { id: "paypal", name: "PayPal", fee: "2.5%", processingTime: "Instant" },
];

const Withdrawal = () => {
  const [amount, setAmount] = useState("");
  const [method, setMethod] = useState("");
  const [walletAddress, setWalletAddress] = useState("");
  const [bankDetails, setBankDetails] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const availableBalance = 2500; // Mock balance

  const handleWithdrawal = async () => {
    if (!amount || !method) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (parseFloat(amount) > availableBalance) {
      toast.error("Insufficient balance");
      return;
    }

    if (parseFloat(amount) < 50) {
      toast.error("Minimum withdrawal amount is $50");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      toast.success("Withdrawal request submitted successfully");
      setAmount("");
      setMethod("");
      setWalletAddress("");
      setBankDetails("");
      setIsSubmitting(false);
    }, 2000);
  };

  const selectedMethod = withdrawalMethods.find(m => m.id === method);
  const withdrawalAmount = parseFloat(amount) || 0;
  const feeAmount = selectedMethod ? withdrawalAmount * (parseFloat(selectedMethod.fee) / 100) : 0;
  const netAmount = withdrawalAmount - feeAmount;

  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 flex items-center gap-3">
            <Download className="h-8 w-8 text-primary" />
            <span className="text-gradient">Withdrawal</span>
          </h1>
          <p className="text-muted-foreground">
            Withdraw your earnings securely and efficiently
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Withdrawal Form */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="card-gradient border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Wallet className="h-5 w-5 text-primary" />
                  Withdrawal Request
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Available Balance */}
                <div className="bg-muted/30 p-4 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">Available Balance</span>
                    <span className="text-2xl font-bold text-success">${availableBalance.toLocaleString()}</span>
                  </div>
                </div>

                {/* Amount Input */}
                <div>
                  <Label htmlFor="amount">Withdrawal Amount (USD)</Label>
                  <Input
                    id="amount"
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter amount (min $50)"
                    className="mt-1"
                  />
                  <p className="text-xs text-muted-foreground mt-1">
                    Minimum withdrawal: $50 • Maximum: ${availableBalance.toLocaleString()}
                  </p>
                </div>

                {/* Withdrawal Method */}
                <div>
                  <Label>Withdrawal Method</Label>
                  <Select value={method} onValueChange={setMethod}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Select withdrawal method" />
                    </SelectTrigger>
                    <SelectContent>
                      {withdrawalMethods.map((method) => (
                        <SelectItem key={method.id} value={method.id}>
                          <div className="flex flex-col">
                            <span>{method.name}</span>
                            <span className="text-xs text-muted-foreground">
                              Fee: {method.fee} • {method.processingTime}
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Method-specific fields */}
                {method === "crypto" && (
                  <div>
                    <Label htmlFor="wallet">Wallet Address</Label>
                    <Input
                      id="wallet"
                      value={walletAddress}
                      onChange={(e) => setWalletAddress(e.target.value)}
                      placeholder="Enter your wallet address"
                      className="mt-1"
                    />
                  </div>
                )}

                {method === "bank" && (
                  <div>
                    <Label htmlFor="bank">Bank Account Details</Label>
                    <Textarea
                      id="bank"
                      value={bankDetails}
                      onChange={(e) => setBankDetails(e.target.value)}
                      placeholder="Enter bank account number, routing number, and bank name"
                      className="mt-1"
                      rows={3}
                    />
                  </div>
                )}

                {method === "paypal" && (
                  <div>
                    <Label htmlFor="paypal">PayPal Email</Label>
                    <Input
                      id="paypal"
                      type="email"
                      value={walletAddress}
                      onChange={(e) => setWalletAddress(e.target.value)}
                      placeholder="Enter your PayPal email address"
                      className="mt-1"
                    />
                  </div>
                )}

                <Button
                  onClick={handleWithdrawal}
                  disabled={isSubmitting || !amount || !method}
                  className="w-full"
                  variant="hero"
                >
                  {isSubmitting ? "Processing..." : "Submit Withdrawal Request"}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Summary & Info */}
          <div className="space-y-6">
            {/* Withdrawal Summary */}
            {amount && selectedMethod && (
              <Card className="card-gradient border-border/50">
                <CardHeader>
                  <CardTitle className="text-lg">Withdrawal Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Amount:</span>
                    <span className="font-semibold">${withdrawalAmount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Fee ({selectedMethod.fee}):</span>
                    <span className="font-semibold text-destructive">-${feeAmount.toFixed(2)}</span>
                  </div>
                  <div className="border-t border-border pt-2">
                    <div className="flex justify-between">
                      <span className="font-semibold">Net Amount:</span>
                      <span className="font-bold text-success">${netAmount.toFixed(2)}</span>
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground mt-3">
                    <div className="flex items-center gap-2">
                      <Clock className="h-3 w-3" />
                      Processing time: {selectedMethod.processingTime}
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Important Information */}
            <Card className="card-gradient border-border/50">
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <AlertCircle className="h-5 w-5 text-warning" />
                  Important Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm text-muted-foreground">
                <p>• Withdrawals are processed within business hours</p>
                <p>• Bank transfers may take 1-3 business days</p>
                <p>• Crypto withdrawals are usually instant</p>
                <p>• Double-check your payment details before submitting</p>
                <p>• Contact support if you need assistance</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Withdrawal;