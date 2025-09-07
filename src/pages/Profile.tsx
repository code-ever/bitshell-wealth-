import { useState } from "react";
import DashboardSidebar from "@/components/DashboardSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { User, Mail, Phone, MapPin, Calendar, Shield, Award, Edit, Save, Camera } from "lucide-react";
import { toast } from "sonner";

const Profile = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    firstName: "John",
    lastName: "Smith",
    email: "john.smith@email.com",
    phone: "+1 (555) 123-4567",
    country: "United States",
    city: "New York",
    joinDate: "January 15, 2024",
    kycStatus: "Verified",
    membershipLevel: "Silver Member",
    notifications: {
      email: true,
      sms: false,
      push: true
    }
  });

  const handleSave = () => {
    toast.success("Profile updated successfully!");
    setIsEditing(false);
  };

  const investmentHistory = [
    { plan: "Annual Plan", amount: "$3,450", date: "2024-01-15", status: "Active", returns: "$276.00" },
    { plan: "Short-Term Plan", amount: "$1,200", date: "2024-02-01", status: "Completed", returns: "$144.00" },
  ];

  const achievements = [
    { title: "First Investment", description: "Made your first investment", date: "Jan 2024", icon: Award },
    { title: "Verified Account", description: "Completed KYC verification", date: "Jan 2024", icon: Shield },
    { title: "Silver Member", description: "Reached Silver membership level", date: "Feb 2024", icon: User },
  ];

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      
      <div className="lg:ml-20 transition-all duration-300">
        <div className="p-6 lg:p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">
              User <span className="text-gradient">Profile</span>
            </h1>
            <p className="text-muted-foreground">Manage your personal information and account settings</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Profile Overview */}
            <Card className="lg:col-span-2 card-gradient border-border/50">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <User className="w-5 h-5 text-primary" />
                  Profile Information
                </CardTitle>
                <Button
                  variant={isEditing ? "hero" : "outline"}
                  size="sm"
                  onClick={isEditing ? handleSave : () => setIsEditing(true)}
                >
                  {isEditing ? <Save className="w-4 h-4 mr-2" /> : <Edit className="w-4 h-4 mr-2" />}
                  {isEditing ? "Save" : "Edit"}
                </Button>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Avatar Section */}
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <Avatar className="w-20 h-20">
                      <AvatarImage src="" alt="Profile" />
                      <AvatarFallback className="text-2xl font-bold bg-gradient-primary text-background">
                        {profileData.firstName[0]}{profileData.lastName[0]}
                      </AvatarFallback>
                    </Avatar>
                    {isEditing && (
                      <Button size="icon" variant="outline" className="absolute -bottom-2 -right-2 h-8 w-8">
                        <Camera className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{profileData.firstName} {profileData.lastName}</h3>
                    <p className="text-muted-foreground">{profileData.email}</p>
                    <div className="flex gap-2 mt-2">
                      <Badge className="bg-success/20 text-success">{profileData.kycStatus}</Badge>
                      <Badge variant="secondary">{profileData.membershipLevel}</Badge>
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Personal Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label>First Name</Label>
                    <Input
                      value={profileData.firstName}
                      onChange={(e) => setProfileData({...profileData, firstName: e.target.value})}
                      disabled={!isEditing}
                    />
                  </div>
                  <div>
                    <Label>Last Name</Label>
                    <Input
                      value={profileData.lastName}
                      onChange={(e) => setProfileData({...profileData, lastName: e.target.value})}
                      disabled={!isEditing}
                    />
                  </div>
                  <div>
                    <Label>Email</Label>
                    <Input
                      value={profileData.email}
                      onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                      disabled={!isEditing}
                    />
                  </div>
                  <div>
                    <Label>Phone</Label>
                    <Input
                      value={profileData.phone}
                      onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                      disabled={!isEditing}
                    />
                  </div>
                  <div>
                    <Label>Country</Label>
                    <Input
                      value={profileData.country}
                      onChange={(e) => setProfileData({...profileData, country: e.target.value})}
                      disabled={!isEditing}
                    />
                  </div>
                  <div>
                    <Label>City</Label>
                    <Input
                      value={profileData.city}
                      onChange={(e) => setProfileData({...profileData, city: e.target.value})}
                      disabled={!isEditing}
                    />
                  </div>
                </div>

                <Separator />

                {/* Notification Settings */}
                <div>
                  <h4 className="font-semibold mb-4">Notification Preferences</h4>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Mail className="w-4 h-4 text-muted-foreground" />
                        <span>Email Notifications</span>
                      </div>
                      <Switch
                        checked={profileData.notifications.email}
                        onCheckedChange={(checked) => 
                          setProfileData({
                            ...profileData, 
                            notifications: {...profileData.notifications, email: checked}
                          })
                        }
                        disabled={!isEditing}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                        <span>SMS Notifications</span>
                      </div>
                      <Switch
                        checked={profileData.notifications.sms}
                        onCheckedChange={(checked) => 
                          setProfileData({
                            ...profileData, 
                            notifications: {...profileData.notifications, sms: checked}
                          })
                        }
                        disabled={!isEditing}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Account Stats */}
            <div className="space-y-6">
              <Card className="card-gradient border-border/50">
                <CardHeader>
                  <CardTitle className="text-lg">Account Stats</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <div className="text-sm text-muted-foreground">Member Since</div>
                      <div className="font-medium">{profileData.joinDate}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <div>
                      <div className="text-sm text-muted-foreground">Location</div>
                      <div className="font-medium">{profileData.city}, {profileData.country}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Shield className="w-4 h-4 text-success" />
                    <div>
                      <div className="text-sm text-muted-foreground">KYC Status</div>
                      <div className="font-medium text-success">{profileData.kycStatus}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Achievements */}
              <Card className="card-gradient border-border/50">
                <CardHeader>
                  <CardTitle className="text-lg">Achievements</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {achievements.map((achievement, index) => {
                    const IconComponent = achievement.icon;
                    return (
                      <div key={index} className="flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <IconComponent className="w-4 h-4 text-primary" />
                        </div>
                        <div className="flex-1">
                          <div className="font-medium text-sm">{achievement.title}</div>
                          <div className="text-xs text-muted-foreground">{achievement.description}</div>
                        </div>
                        <div className="text-xs text-muted-foreground">{achievement.date}</div>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Investment History */}
          <Card className="card-gradient border-border/50">
            <CardHeader>
              <CardTitle>Investment History</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border/20">
                      <th className="text-left py-3 px-2">Plan</th>
                      <th className="text-left py-3 px-2">Amount</th>
                      <th className="text-left py-3 px-2">Date</th>
                      <th className="text-left py-3 px-2">Status</th>
                      <th className="text-left py-3 px-2">Returns</th>
                    </tr>
                  </thead>
                  <tbody>
                    {investmentHistory.map((investment, index) => (
                      <tr key={index} className="border-b border-border/10">
                        <td className="py-3 px-2 font-medium">{investment.plan}</td>
                        <td className="py-3 px-2 text-primary font-semibold">{investment.amount}</td>
                        <td className="py-3 px-2 text-muted-foreground">{investment.date}</td>
                        <td className="py-3 px-2">
                          <Badge 
                            variant={investment.status === 'Active' ? 'default' : 'secondary'}
                            className={investment.status === 'Active' ? 'bg-success/20 text-success' : 'bg-primary/20 text-primary'}
                          >
                            {investment.status}
                          </Badge>
                        </td>
                        <td className="py-3 px-2 text-accent font-semibold">{investment.returns}</td>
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

export default Profile;