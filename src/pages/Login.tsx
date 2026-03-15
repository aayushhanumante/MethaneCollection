import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import logo from "@/assets/bioharvest-logo.png";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  
  // State to trigger the deconstruction
  const [isExiting, setIsExiting] = useState(false);

  const triggerDeconstruction = () => {
    setIsExiting(true);
    
    // Wait exactly 800ms for the pieces to fly off screen before loading the dashboard
    setTimeout(() => {
      navigate("/dashboard");
    }, 800);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // ==========================================
    // BACKEND TEAMMATE NOTE: 
    // Run your Firebase auth here. On success, call `triggerDeconstruction()`.
    // ==========================================
    triggerDeconstruction();
  };

  const handleGoogleLogin = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    triggerDeconstruction();
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4 overflow-hidden">
      
      {/* The main card loses its background and shadow during exit to emphasize the pieces breaking apart */}
      <Card className={`w-full max-w-md transition-all duration-700 ease-in-out ${
        isExiting ? "bg-transparent border-transparent shadow-none" : "shadow-lg border-border/50 animate-in fade-in duration-1000"
      }`}>
        
        {/* Header flies UP */}
        <CardHeader className={`flex flex-col items-center gap-2 pb-2 transition-all duration-500 ease-in-out ${
          isExiting ? "-translate-y-16 opacity-0 scale-90" : "translate-y-0 opacity-100"
        }`}>
          <img src={logo} alt="BIOharvest logo" className="h-20 w-20" />
          <h1 className="text-2xl font-bold text-foreground">BIOharvest</h1>
          <p className="text-sm text-muted-foreground">Smart CH₄ Collection System</p>
        </CardHeader>
        
        <CardContent className="space-y-4 overflow-hidden p-6">
          
          {/* Google Button flies LEFT */}
          <div className={`transition-all duration-500 delay-75 ease-in-out ${
            isExiting ? "-translate-x-20 opacity-0" : "translate-x-0 opacity-100"
          }`}>
            <Button
              variant="outline"
              className="w-full gap-2 hover:bg-muted/50 transition-colors"
              onClick={handleGoogleLogin}
              disabled={isExiting}
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>  
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>    
              </svg>
              Continue with Google
            </Button>
          </div>

          {/* Separator fades OUT */}
          <div className={`flex items-center gap-3 transition-opacity duration-300 ${isExiting ? "opacity-0" : "opacity-100"}`}>
            <Separator className="flex-1" />
            <span className="text-xs text-muted-foreground">or</span>
            <Separator className="flex-1" />
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            
            {/* Email Input flies RIGHT */}
            <div className={`space-y-2 transition-all duration-500 delay-100 ease-in-out ${
              isExiting ? "translate-x-20 opacity-0" : "translate-x-0 opacity-100"
            }`}>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@bioharvest.io"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="transition-colors focus-visible:ring-primary/50"
                disabled={isExiting}
              />
            </div>
            
            {/* Password Input flies RIGHT slightly slower */}
            <div className={`space-y-2 transition-all duration-500 delay-150 ease-in-out ${
              isExiting ? "translate-x-24 opacity-0" : "translate-x-0 opacity-100"
            }`}>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="transition-colors focus-visible:ring-primary/50"
                disabled={isExiting}
              />
            </div>
            
            {/* Submit Button drops DOWN */}
            <div className={`transition-all duration-500 delay-200 ease-in-out ${
              isExiting ? "translate-y-16 opacity-0" : "translate-y-0 opacity-100"
            }`}>
              <Button 
                type="submit" 
                className="w-full transition-shadow duration-300 hover:shadow-md"
                disabled={isExiting}
              >
                Sign In
              </Button>
            </div>

          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;