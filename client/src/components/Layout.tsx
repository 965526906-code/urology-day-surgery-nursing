import { useState } from "react";
import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  ClipboardList, 
  Stethoscope, 
  Activity, 
  BedDouble, 
  LogOut, 
  Phone,
  Menu,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [location] = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navItems = [
    { name: "Dashboard", path: "/", icon: LayoutDashboard },
    { name: "Pre-hospital Care", path: "/pre-hospital", icon: ClipboardList },
    { name: "Pre-operative Care", path: "/pre-operative", icon: Stethoscope },
    { name: "Intra-operative Care", path: "/intra-operative", icon: Activity },
    { name: "Post-operative Care", path: "/post-operative", icon: BedDouble },
    { name: "Discharge Mgmt", path: "/discharge", icon: LogOut },
    { name: "Follow-up Mgmt", path: "/follow-up", icon: Phone },
  ];

  return (
    <div className="min-h-screen bg-background flex">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={cn(
          "fixed lg:static inset-y-0 left-0 z-50 w-64 bg-sidebar border-r border-sidebar-border transform transition-transform duration-200 ease-in-out lg:transform-none flex flex-col",
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="p-6 border-b border-sidebar-border flex items-center gap-3">
          <img src="/images/logo.png" alt="Logo" className="h-10 w-10 object-contain" />
          <div>
            <h1 className="font-bold text-sm text-sidebar-foreground leading-tight">
              GMU First Affiliated<br/>Hospital
            </h1>
            <p className="text-xs text-sidebar-foreground/70 mt-0.5">Urology Day Surgery</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {navItems.map((item) => {
            const isActive = location === item.path;
            return (
              <Link key={item.path} href={item.path}>
                <div 
                  className={cn(
                    "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors cursor-pointer",
                    isActive 
                      ? "bg-sidebar-accent text-sidebar-accent-foreground" 
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                  )}
                  onClick={() => setIsSidebarOpen(false)}
                >
                  <item.icon className={cn("h-5 w-5", isActive ? "text-primary" : "text-sidebar-foreground/50")} />
                  {item.name}
                </div>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-sidebar-border">
          <div className="bg-sidebar-accent/50 rounded-lg p-3 text-xs text-sidebar-foreground/70">
            <p className="font-medium text-sidebar-foreground mb-1">Contact Info</p>
            <p>Tel: +86-20-XXXX</p>
            <p className="truncate" title="fangqinghong@gzhmu.edu.cn">Email: fangqinghong@...</p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Mobile Header */}
        <header className="lg:hidden h-16 border-b bg-background flex items-center px-4 justify-between">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => setIsSidebarOpen(true)}>
              <Menu className="h-5 w-5" />
            </Button>
            <span className="font-semibold text-sm">Urology Day Surgery Nursing Mgmt</span>
          </div>
          <img src="/images/logo.png" alt="Logo" className="h-8 w-8 object-contain" />
        </header>

        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="max-w-6xl mx-auto w-full">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
