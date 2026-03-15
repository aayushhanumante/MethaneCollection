import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Wind } from "lucide-react";

const Welcome = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Automatically redirect to the login page after 1.5 seconds
    const timer = setTimeout(() => {
      navigate("/login");
    }, 1500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="h-screen w-full flex flex-col items-center justify-center bg-background">
      <div className="flex flex-col items-center space-y-6 animate-in fade-in zoom-in-95 duration-700 fill-mode-both">
        
        {/* Animated Icon/Logo */}
        <div className="h-24 w-24 rounded-full bg-primary/10 flex items-center justify-center animate-pulse">
          <Wind className="h-12 w-12 text-primary" />
        </div>
        
        {/* App Title */}
        <div className="space-y-2 text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">
            BioHarvest
          </h1>
          <p className="text-lg text-muted-foreground animate-in slide-in-from-bottom-4 fade-in duration-500 delay-300 fill-mode-both">
            Smart CH₄ Collection System
          </p>
        </div>

        {/* Loading Dots */}
        <div className="flex gap-2 pt-8 animate-in fade-in duration-500 delay-500 fill-mode-both">
          <div className="h-2.5 w-2.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: "0ms" }} />
          <div className="h-2.5 w-2.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: "150ms" }} />
          <div className="h-2.5 w-2.5 rounded-full bg-primary animate-bounce" style={{ animationDelay: "300ms" }} />
        </div>

      </div>
    </div>
  );
};

export default Welcome;