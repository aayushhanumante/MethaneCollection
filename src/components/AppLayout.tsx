import { Outlet, useNavigate } from "react-router-dom";
import { AppSidebar } from "@/components/AppSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Bell, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { alerts } from "@/data/mockData";

const AppLayout = () => {
  const navigate = useNavigate();

  // ==========================================
  // BACKEND TEAMMATE NOTE: 
  // 1. Fetch the currently logged-in user's profile info to replace the "Admin" text.
  // 2. Add a real-time listener (e.g., Firebase onSnapshot) for the alerts collection 
  //    to dynamically update this notification badge count.
  // ==========================================
  const activeAlertCount = alerts.filter(a => a.severity === "high" || a.severity === "critical").length;

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-14 flex items-center justify-between border-b px-4 bg-card animate-in slide-in-from-top-4 fade-in duration-500">
            <div className="flex items-center gap-2">
              <SidebarTrigger className="hover:bg-accent transition-colors" />
              <span className="text-lg font-semibold text-foreground hidden sm:block">BIOharvest</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate("/dashboard/alerts")}
                className="relative p-2 rounded-md hover:bg-accent transition-colors hover:scale-105"
              >
                <Bell className="h-5 w-5 text-muted-foreground" />
                {activeAlertCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px] animate-pulse bg-red-500">
                    {activeAlertCount}
                  </Badge>
                )}
              </button>
              <div className="flex items-center gap-2 pl-2 border-l">
                <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center hover:ring-2 ring-primary/50 transition-all cursor-pointer">
                  <User className="h-4 w-4 text-primary-foreground" />
                </div>
                <span className="text-sm font-medium text-foreground hidden sm:block">Admin</span>
              </div>
            </div>
          </header>
          <main className="flex-1 overflow-auto p-4 md:p-6 animate-in fade-in duration-700 delay-200 fill-mode-both">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
};

export default AppLayout;