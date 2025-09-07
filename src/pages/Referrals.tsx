import { useState } from "react";
import DashboardSidebar from "@/components/DashboardSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Users, Share2, DollarSign, Copy, UserPlus, Trophy, Gift } from "lucide-react";
import { toast } from "sonner";

const dummyReferrals = [
  { name: "John Smith", email: "john@email.com", joinDate: "2024-01-15", invested: "$3,450", status: "Active", commission: "$103.50" },
  { name: "Sarah Wilson", email: "sarah@email.com", joinDate: "2024-01-20", invested: "$1,200", status: "Active", commission: "$36.00" },
  { name: "Mike Johnson", email: "mike@email.com", joinDate: "2024-02-01", invested: "$5,600", status: "Active", commission: "$168.00" },
  { name: "Emma Davis", email: "emma@email.com", joinDate: "2024-02-10", invested: "$2,400", status: "Pending", commission: "$0.00" },
  { name: "Robert Brown", email: "robert@email.com", joinDate: "2024-02-15", invested: "$1,200", status: "Active", commission: "$36.00" }
];

const Referrals = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const referralLink = "https://bitshell.com/ref/BTS123456";
  
  const copyToClipboard = () => {
    navigator.clipboard.writeText(referralLink);
    toast.success("Referral link copied to clipboard!");
  };

  const totalCommissions = dummyReferrals.reduce((sum, ref) => sum + parseFloat(ref.commission.replace('$', '')), 0);
  const activeReferrals = dummyReferrals.filter(ref => ref.status === 'Active').length;

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      
      <div className="lg:ml-20 transition-all duration-300">
        <div className="p-6 lg:p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">
              <span className="text-gradient">Referral Program</span>
            </h1>
            <p className="text-muted-foreground">Invite friends and earn commission on their investments</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="card-gradient border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Referrals</p>
                    <p className="text-2xl font-bold text-foreground">{dummyReferrals.length}</p>
                  </div>
                  <div className="p-3 bg-primary/10 rounded-full">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="card-gradient border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Active Referrals</p>
                    <p className="text-2xl font-bold text-foreground">{activeReferrals}</p>
                  </div>
                  <div className="p-3 bg-success/10 rounded-full">
                    <UserPlus className="w-6 h-6 text-success" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="card-gradient border-border/50">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Total Commissions</p>
                    <p className="text-2xl font-bold text-foreground">${totalCommissions.toFixed(2)}</p>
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
                    <p className="text-sm text-muted-foreground mb-1">Referral Level</p>
                    <p className="text-lg font-bold text-foreground">Silver</p>
                    <Badge variant="secondary" className="text-xs">3% Commission</Badge>
                  </div>
                  <div className="p-3 bg-warning/10 rounded-full">
                    <Trophy className="w-6 h-6 text-warning" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Referral Link */}
            <Card className="lg:col-span-2 card-gradient border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Share2 className="w-5 h-5 text-primary" />
                  Your Referral Link
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <Input value={referralLink} readOnly className="flex-1" />
                  <Button onClick={copyToClipboard} size="icon">
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-sm text-muted-foreground">
                  Share this link with friends to earn 3% commission on their investments. 
                  The more you refer, the higher your commission rate!
                </p>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">Share via Email</Button>
                  <Button variant="outline" size="sm">Share on Social</Button>
                  <Button variant="outline" size="sm">Generate QR Code</Button>
                </div>
              </CardContent>
            </Card>

            {/* Commission Levels */}
            <Card className="card-gradient border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gift className="w-5 h-5 text-accent" />
                  Commission Levels
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Bronze (0-4 refs)</span>
                    <Badge variant="outline">2%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Silver (5-14 refs)</span>
                    <Badge className="bg-primary/20 text-primary">3%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Gold (15-29 refs)</span>
                    <Badge variant="outline">4%</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm">Platinum (30+ refs)</span>
                    <Badge variant="outline">5%</Badge>
                  </div>
                </div>
                <div className="pt-2">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Progress to Gold</span>
                    <span>{dummyReferrals.length}/15</span>
                  </div>
                  <Progress value={(dummyReferrals.length / 15) * 100} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Referrals Table */}
          <Card className="card-gradient border-border/50">
            <CardHeader>
              <CardTitle>Your Referrals</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border/20">
                      <th className="text-left py-3 px-2">Name</th>
                      <th className="text-left py-3 px-2">Email</th>
                      <th className="text-left py-3 px-2">Join Date</th>
                      <th className="text-left py-3 px-2">Invested</th>
                      <th className="text-left py-3 px-2">Status</th>
                      <th className="text-left py-3 px-2">Commission</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dummyReferrals.map((referral, index) => (
                      <tr key={index} className="border-b border-border/10">
                        <td className="py-3 px-2 font-medium">{referral.name}</td>
                        <td className="py-3 px-2 text-muted-foreground">{referral.email}</td>
                        <td className="py-3 px-2 text-muted-foreground">{referral.joinDate}</td>
                        <td className="py-3 px-2 text-primary font-semibold">{referral.invested}</td>
                        <td className="py-3 px-2">
                          <Badge 
                            variant={referral.status === 'Active' ? 'default' : 'secondary'}
                            className={referral.status === 'Active' ? 'bg-success/20 text-success' : ''}
                          >
                            {referral.status}
                          </Badge>
                        </td>
                        <td className="py-3 px-2 text-accent font-semibold">{referral.commission}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Referrals;