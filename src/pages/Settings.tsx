import { useState } from "react";
import DashboardSidebar from "@/components/DashboardSidebar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings as SettingsIcon } from "lucide-react";

const Settings = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <DashboardSidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />
      
      <div className="lg:ml-20 transition-all duration-300">
        <div className="p-6 lg:p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold mb-2">
              Account <span className="text-gradient">Settings</span>
            </h1>
            <p className="text-muted-foreground">Manage your account preferences</p>
          </div>

          <Card className="card-gradient border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <SettingsIcon className="w-5 h-5 text-primary" />
                Settings Panel
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">Settings interface will be implemented here</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Settings;