import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  LayoutDashboard, 
  ShoppingCart, 
  BarChart3, 
  TrendingUp, 
  LineChart, 
  HeadphonesIcon, 
  Settings, 
  Users, 
  User, 
  LogOut,
  Menu,
  X,
  Sparkles
} from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const sidebarItems = [
  { 
    name: "Dashboard", 
    path: "/dashboard", 
    icon: LayoutDashboard,
    description: "Overview & stats"
  },
  { 
    name: "Buy Bitshell", 
    path: "/buy", 
    icon: ShoppingCart,
    description: "Investment plans"
  },
  { 
    name: "Monitor Your Bitshell", 
    path: "/monitor", 
    icon: BarChart3,
    description: "Track investments"
  },
  { 
    name: "Statistics", 
    path: "/statistics", 
    icon: TrendingUp,
    description: "Performance data"
  },
  { 
    name: "Predictions", 
    path: "/predictions", 
    icon: LineChart,
    description: "AI forecasts"
  },
  { 
    name: "Support", 
    path: "/support", 
    icon: HeadphonesIcon,
    description: "24/7 assistance"
  },
  { 
    name: "Settings", 
    path: "/settings", 
    icon: Settings,
    description: "Account settings"
  },
  { 
    name: "Referrals", 
    path: "/referrals", 
    icon: Users,
    description: "Invite & earn"
  },
  { 
    name: "Profile", 
    path: "/profile", 
    icon: User,
    description: "Personal info"
  }
];

interface DashboardSidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const DashboardSidebar = ({ isOpen, setIsOpen }: DashboardSidebarProps) => {
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    // Handle logout logic here
    navigate("/");
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed top-0 left-0 h-full bg-card/95 backdrop-blur border-r border-border/50 z-50 transition-all duration-300
        ${isOpen ? 'w-80 translate-x-0' : 'w-80 -translate-x-full lg:translate-x-0 lg:w-20'}
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-border/50">
            <div className="flex items-center justify-between">
              <Link to="/" className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-background" />
                </div>
                {(isOpen || window.innerWidth >= 1024) && (
                  <span className="text-xl font-bold text-gradient">Bitshell</span>
                )}
              </Link>
              <Button 
                variant="ghost" 
                size="icon"
                className="lg:hidden"
                onClick={() => setIsOpen(false)}
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* User Info */}
          {(isOpen || window.innerWidth >= 1024) && (
            <div className="p-6 border-b border-border/50">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-secondary rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-foreground">Welcome back!</div>
                  <div className="text-sm text-muted-foreground">Investor</div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="space-y-2">
              {sidebarItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <Button
                    key={item.path}
                    variant={isActive(item.path) ? "secondary" : "ghost"}
                    className={`
                      w-full justify-start h-auto p-4 text-left
                      ${isActive(item.path) 
                        ? "bg-primary/10 text-primary border border-primary/20" 
                        : "hover:bg-muted/50"
                      }
                    `}
                    asChild
                  >
                    <Link to={item.path}>
                      <div className="flex items-center space-x-3">
                        <IconComponent className="h-5 w-5 flex-shrink-0" />
                        {(isOpen || window.innerWidth >= 1024) && (
                          <div>
                            <div className="font-medium">{item.name}</div>
                            <div className="text-xs text-muted-foreground">
                              {item.description}
                            </div>
                          </div>
                        )}
                      </div>
                    </Link>
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-border/50">
            <Button
              variant="ghost"
              className="w-full justify-start text-destructive hover:text-destructive hover:bg-destructive/10"
              onClick={handleLogout}
            >
              <LogOut className="h-5 w-5 mr-3" />
              {(isOpen || window.innerWidth >= 1024) && "Logout"}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Toggle Button */}
      <Button
        variant="outline"
        size="icon"
        className="fixed top-4 left-4 z-40 lg:hidden"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Menu className="h-5 w-5" />
      </Button>
    </>
  );
};

export default DashboardSidebar;