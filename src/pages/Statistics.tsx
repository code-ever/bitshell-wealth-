import { useState } from "react";
import DashboardSidebar from "@/components/DashboardSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, User, DollarSign, CheckCircle, Clock, AlertCircle } from "lucide-react";

const Statistics = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const userStats = {
    registrationDate: "2024-01-15",
    totalInvested: 0,
    totalProfit: 0,
    activeInvestments: 0,
    completedInvestments: 0,
    referralEarnings: 0,
    kycStatus: "pending"
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-success/10 text-success border-success/20';
      case 'pending': return 'bg-warning/10 text-warning border-warning/20';
      case 'rejected': return 'bg-destructive/10 text-destructive border-destructive/20';
      default: return 'bg-muted/10 text-muted-foreground border-muted/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'confirmed': return <CheckCircle className="w-4 h-4" />;
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'rejected': return <AlertCircle className="w-4 h-4" />;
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
              Investment <span className="text-gradient">Statistics</span>
            </h1>
            <p className="text-muted-foreground">
              View your account details and investment performance
            </p>
          </div>

          {/* Account Overview */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="card-gradient border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Registration Date</p>
                    <p className="text-lg font-bold text-foreground">
                      {new Date(userStats.registrationDate).toLocaleDateString()}
                    </p>
                    <p className="text-xs text-muted-foreground">Account created</p>
                  </div>
                  <div className="p-3 bg-primary/10 rounded-full">
                    <Calendar className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="card-gradient border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Invested</p>
                    <p className="text-lg font-bold text-foreground">
                      ${userStats.totalInvested.toLocaleString()}
                    </p>
                    <p className="text-xs text-muted-foreground">Lifetime investment</p>
                  </div>
                  <div className="p-3 bg-accent/10 rounded-full">
                    <DollarSign className="w-6 h-6 text-accent" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="card-gradient border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Profit</p>
                    <p className="text-lg font-bold text-foreground">
                      ${userStats.totalProfit.toLocaleString()}
                    </p>
                    <p className="text-xs text-success">Ready to start earning</p>
                  </div>
                  <div className="p-3 bg-success/10 rounded-full">
                    <CheckCircle className="w-6 h-6 text-success" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="card-gradient border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">KYC Status</p>
                    <Badge className={getStatusColor(userStats.kycStatus)}>
                      {getStatusIcon(userStats.kycStatus)}
                      <span className="ml-1 capitalize">{userStats.kycStatus}</span>
                    </Badge>
                    <p className="text-xs text-muted-foreground mt-1">Verification status</p>
                  </div>
                  <div className="p-3 bg-warning/10 rounded-full">
                    <User className="w-6 h-6 text-warning" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Statistics */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Investment History */}
            <Card className="card-gradient border-border/50">
              <CardHeader>
                <CardTitle>Investment History</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="text-center py-12">
                    <div className="w-20 h-20 mx-auto mb-4 bg-muted/20 rounded-full flex items-center justify-center">
                      <DollarSign className="w-10 h-10 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">No Investments Yet</h3>
                    <p className="text-muted-foreground mb-6">
                      Your investment history will appear here once you start investing
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Performance Metrics */}
            <Card className="card-gradient border-border/50">
              <CardHeader>
                <CardTitle>Performance Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-muted/20 rounded-lg">
                    <span className="text-muted-foreground">Active Investments</span>
                    <span className="font-bold text-foreground">{userStats.activeInvestments}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-muted/20 rounded-lg">
                    <span className="text-muted-foreground">Completed Investments</span>
                    <span className="font-bold text-foreground">{userStats.completedInvestments}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-muted/20 rounded-lg">
                    <span className="text-muted-foreground">Referral Earnings</span>
                    <span className="font-bold text-success">${userStats.referralEarnings.toLocaleString()}</span>
                  </div>
                  
                  <div className="flex justify-between items-center p-4 bg-muted/20 rounded-lg">
                    <span className="text-muted-foreground">Success Rate</span>
                    <span className="font-bold text-success">100%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Status Indicators */}
          <Card className="card-gradient border-border/50 mt-6">
            <CardHeader>
              <CardTitle>Account Status Guide</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="inline-flex items-center gap-2 bg-success/10 border border-success/20 rounded-full px-4 py-2 mb-3">
                    <CheckCircle className="w-4 h-4 text-success" />
                    <span className="text-sm text-success font-medium">Confirmed</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Investment is active and generating returns
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="inline-flex items-center gap-2 bg-warning/10 border border-warning/20 rounded-full px-4 py-2 mb-3">
                    <Clock className="w-4 h-4 text-warning" />
                    <span className="text-sm text-warning font-medium">Pending</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Awaiting verification or processing
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="inline-flex items-center gap-2 bg-destructive/10 border border-destructive/20 rounded-full px-4 py-2 mb-3">
                    <AlertCircle className="w-4 h-4 text-destructive" />
                    <span className="text-sm text-destructive font-medium">Action Required</span>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Additional information or action needed
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Statistics;