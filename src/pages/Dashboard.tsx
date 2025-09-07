import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { TrendingUp, Wallet, ArrowUpRight, Bitcoin, Coins, Star, History, Download, BarChart3, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";

const Dashboard = () => {
  return (
    <DashboardLayout>
      <div className="p-6 lg:p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            Welcome back! <span className="text-gradient">Your day starts fine.</span>
          </h1>
          <p className="text-muted-foreground">
            Monitor your investments and track your growing wealth
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-1 lg:grid-cols-1 gap-6 mb-8 max-w-md">
          <Card className="card-gradient border-border/50">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Total Bitshell</p>
                  <p className="text-2xl font-bold text-foreground">0.00</p>
                  <p className="text-xs text-success flex items-center gap-1">
                    <TrendingUp className="w-3 h-3" />
                    Ready to invest
                  </p>
                </div>
                <div className="p-3 bg-primary/10 rounded-full">
                  <Wallet className="w-6 h-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Shortcut Icons */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-2xl">
            <Button variant="outline" className="h-20 flex-col gap-2 bg-card/50 hover:bg-card/80" asChild>
              <Link to="/buy">
                <ShoppingCart className="h-6 w-6 text-primary" />
                <span className="text-xs">Buy Bitshell</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2 bg-card/50 hover:bg-card/80" asChild>
              <Link to="/statistics">
                <BarChart3 className="h-6 w-6 text-accent" />
                <span className="text-xs">Statistics</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2 bg-card/50 hover:bg-card/80" asChild>
              <Link to="/statistics">
                <History className="h-6 w-6 text-success" />
                <span className="text-xs">History</span>
              </Link>
            </Button>
            <Button variant="outline" className="h-20 flex-col gap-2 bg-card/50 hover:bg-card/80" asChild>
              <Link to="/withdrawal">
                <Download className="h-6 w-6 text-warning" />
                <span className="text-xs">Withdraw</span>
              </Link>
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Investment Progress */}
          <Card className="lg:col-span-2 card-gradient border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Investment Progress
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="text-center py-12">
                <div className="w-32 h-32 mx-auto mb-6 relative">
                  <Progress value={0} className="w-full h-2" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-muted-foreground">0%</div>
                      <div className="text-sm text-muted-foreground">Complete</div>
                    </div>
                  </div>
                </div>
                <h3 className="text-lg font-semibold mb-2">Ready to Start Your Journey?</h3>
                <p className="text-muted-foreground mb-6">
                  Choose an investment plan to begin building your wealth with Bitshell
                </p>
                <Button variant="hero" className="group" asChild>
                  <Link to="/buy">
                    Buy Bitshell
                    <ArrowUpRight className="w-4 h-4 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Quick Actions & Crypto Widget */}
          <div className="space-y-6">
            {/* Quick Buy */}
            <Card className="card-gradient border-border/50">
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link to="/buy">
                    <Bitcoin className="w-4 h-4 mr-2 text-warning" />
                    Buy Short-Term Plan
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link to="/buy">
                    <Coins className="w-4 h-4 mr-2 text-accent" />
                    Buy Annual Plan
                  </Link>
                </Button>
                <Button variant="outline" className="w-full justify-start" asChild>
                  <Link to="/buy">
                    <Star className="w-4 h-4 mr-2 text-success" />
                    Buy Long-Term Plan
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Crypto Live Widget */}
            <Card className="card-gradient border-border/50">
              <CardHeader>
                <CardTitle className="text-lg">Live Crypto Prices</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Bitcoin className="w-5 h-5 text-warning" />
                    <span className="font-medium">BTC</span>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">$43,250</div>
                    <div className="text-xs text-success">+2.4%</div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Coins className="w-5 h-5 text-accent" />
                    <span className="font-medium">ETH</span>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">$2,680</div>
                    <div className="text-xs text-success">+1.8%</div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-warning rounded-full flex items-center justify-center">
                      <span className="text-xs font-bold text-background">B</span>
                    </div>
                    <span className="font-medium">BNB</span>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">$245</div>
                    <div className="text-xs text-destructive">-0.5%</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;