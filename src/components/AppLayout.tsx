import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { AppSidebar } from "@/components/AppSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Bell, User, LogOut, Settings, Shield } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { alerts } from "@/data/mockData";

const AppLayout = () => {
  const navigate = useNavigate();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);

  const activeAlertCount = alerts.filter(a => a.severity === "high" || a.severity === "critical").length;

  const handleSignOut = () => {
    setIsProfileOpen(false);
    setIsSigningOut(true);

    // ==========================================
    // NOTE: 
    // Call Firebase signOut(auth) here. 
    // ==========================================

    // Wait 1.5s for the cinematic disconnect animation, then route to login
    setTimeout(() => {
      navigate("/login");
    }, 1500);
  };

  return (
    <SidebarProvider>
      
      {/* --- CINEMATIC SIGN-OUT OVERLAY --- */}
      <div 
        className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background/95 backdrop-blur-md transition-all duration-700 ease-in-out ${
          isSigningOut ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <Shield className={`h-16 w-16 text-muted-foreground mb-4 transition-all duration-1000 ${isSigningOut ? "scale-100 opacity-100" : "scale-50 opacity-0"}`} />
        <h2 className="text-2xl font-bold tracking-widest text-foreground uppercase animate-pulse">
          Disconnecting Session
        </h2>
        <p className="text-muted-foreground mt-2 font-mono">Closing secure connection to BioHarvest grid...</p>
      </div>
      {/* ---------------------------------- */}

      <div className="min-h-screen flex w-full bg-background">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-14 flex items-center justify-between border-b px-4 bg-card animate-in slide-in-from-top-4 fade-in duration-500 relative z-50">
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

              {/* PROFILE DROPDOWN WRAPPER */}
              <div className="relative border-l pl-2">
                <button 
                  onClick={() => setIsProfileOpen(!isProfileOpen)}
                  className="flex items-center gap-2 focus:outline-none"
                >
                  <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center hover:ring-2 ring-primary/50 transition-all cursor-pointer">
                    <User className="h-4 w-4 text-primary-foreground" />
                  </div>
                  <span className="text-sm font-medium text-foreground hidden sm:block">Admin</span>
                </button>

                {/* ANIMATED DROPDOWN MENU */}
                {isProfileOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsProfileOpen(false)} />
                    <div className="absolute right-0 mt-2 w-48 rounded-md border border-border bg-card shadow-lg z-50 animate-in zoom-in-95 slide-in-from-top-2 duration-200 origin-top-right">
                      <div className="p-2 space-y-1">
                        <button 
                          onClick={() => { setIsProfileOpen(false); navigate("/dashboard/profile"); }}
                          className="w-full flex items-center gap-2 px-2 py-2 text-sm text-foreground rounded-md hover:bg-accent transition-colors"
                        >
                          <Settings className="h-4 w-4 text-muted-foreground" />
                          Account Settings
                        </button>
                        <div className="h-px bg-border my-1" />
                        <button 
                          onClick={handleSignOut}
                          className="w-full flex items-center gap-2 px-2 py-2 text-sm text-red-500 rounded-md hover:bg-red-500/10 transition-colors"
                        >
                          <LogOut className="h-4 w-4" />
                          Disconnect
                        </button>
                      </div>
                    </div>
                  </>
                )}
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