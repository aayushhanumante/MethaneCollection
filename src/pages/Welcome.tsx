import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Trash2,
  Activity,
  AlertTriangle,
  Recycle
} from "lucide-react";
import { Button } from "@/components/ui/button";

const Welcome = () => {
  const navigate = useNavigate();
  const [isExiting, setIsExiting] = useState(false);

  const handleGetStarted = () => {
    setIsExiting(true);
    setTimeout(() => {
      navigate("/login");
    }, 400);
  };

  return (
    <div
      className={`relative min-h-screen bg-background transition-opacity duration-300 ${
        isExiting ? "opacity-0" : "opacity-100"
      }`}
    >

      {/* LEFT WALL WITH SUBTLE GLOW */}
      <div className="absolute left-0 top-0 h-full w-2 bg-green-500/30"></div>

      {/* RIGHT WALL WITH SUBTLE GLOW */}
      <div className="absolute right-0 top-0 h-full w-2 bg-green-500/30"></div>

      {/* HERO SECTION */}
      <div className="max-w-7xl mx-auto px-8 pt-24 pb-20 grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT SIDE */}
        <div className="space-y-8 animate-fade-in-up">
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center w-14 h-14 rounded-lg bg-green-500/10 border border-green-500/20">
              <Trash2 className="w-7 h-7 text-green-500" />
            </div>

            <h1 className="text-4xl font-bold tracking-tight animate-text-reveal">
              BioHarvest
            </h1>
          </div>

          <h2 className="text-3xl font-semibold leading-tight animate-text-reveal animation-delay-100">
            Monitor methane emissions from bio-waste systems
          </h2>

          <p className="text-muted-foreground max-w-lg text-lg animate-text-reveal animation-delay-200">
            Track methane production, monitor sensors, and detect hazardous
            gas levels from organic waste sources through a simple dashboard.
          </p>

          <Button
            size="lg"
            onClick={handleGetStarted}
            className="px-10 text-base font-medium transform transition-transform duration-300 hover:scale-105 animate-card-fade-in animation-delay-300"
          >
            Get Started
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        {/* MOCK DASHBOARD */}
        <div className="rounded-xl border border-border bg-muted p-6 shadow-lg space-y-6 animate-fade-in-up animation-delay-200">

          <div className="flex justify-between items-center">
            <div className="text-sm font-medium">Methane Monitor</div>
            <div className="px-3 py-1 text-xs rounded-full bg-green-500/20 text-green-500 animate-pulse">
              System Normal
            </div>
          </div>

          {/* SENSOR CARDS */}
          <div className="grid grid-cols-3 gap-3">
            <div className="p-3 rounded-lg bg-background border border-border animate-card-fade-in animation-delay-400">
              <p className="text-xs text-muted-foreground">Sensor A</p>
              <p className="text-lg font-semibold">24 ppm</p>
            </div>
            <div className="p-3 rounded-lg bg-background border border-border animate-card-fade-in animation-delay-500">
              <p className="text-xs text-muted-foreground">Sensor B</p>
              <p className="text-lg font-semibold">31 ppm</p>
            </div>
            <div className="p-3 rounded-lg bg-background border border-border animate-card-fade-in animation-delay-600">
              <p className="text-xs text-muted-foreground">Sensor C</p>
              <p className="text-lg font-semibold">27 ppm</p>
            </div>
          </div>

          {/* CHART MOCK */}
          <div className="h-32 rounded-lg bg-background border border-border flex items-end gap-2 p-3 animate-card-fade-in animation-delay-700">
            <div className="w-3 h-10 bg-green-500/40 rounded"></div>
            <div className="w-3 h-14 bg-green-500/40 rounded"></div>
            <div className="w-3 h-8 bg-green-500/40 rounded"></div>
            <div className="w-3 h-16 bg-green-500/40 rounded"></div>
            <div className="w-3 h-12 bg-green-500/40 rounded"></div>
            <div className="w-3 h-20 bg-green-500/40 rounded"></div>
          </div>

          {/* ALERT */}
          <div className="flex items-center justify-between text-sm border border-border rounded-lg p-3 bg-background animate-card-fade-in animation-delay-800">
            <span className="text-muted-foreground">Latest Alert</span>
            <span className="text-green-500">No issues detected</span>
          </div>
        </div>
      </div>

      {/* FEATURES */}
      <div className="max-w-7xl mx-auto px-8 pb-28 grid md:grid-cols-3 gap-16 animate-fade-in-up animation-delay-400">
        <div className="p-8 rounded-xl border border-border bg-muted animate-card-fade-in animation-delay-500">
          <Activity className="h-7 w-7 text-green-500 mb-5" />
          <p className="font-semibold text-lg">Real-time Monitoring</p>
          <p className="text-sm text-muted-foreground mt-2">
            Track methane levels from sensors continuously.
          </p>
        </div>

        <div className="p-8 rounded-xl border border-border bg-muted animate-card-fade-in animation-delay-600">
          <Recycle className="h-7 w-7 text-green-500 mb-5" />
          <p className="font-semibold text-lg">Waste Sources</p>
          <p className="text-sm text-muted-foreground mt-2">
            Manage organic waste inputs and methane generation.
          </p>
        </div>

        <div className="p-8 rounded-xl border border-border bg-muted animate-card-fade-in animation-delay-700">
          <AlertTriangle className="h-7 w-7 text-green-500 mb-5" />
          <p className="font-semibold text-lg">Safety Alerts</p>
          <p className="text-sm text-muted-foreground mt-2">
            Detect dangerous methane levels early.
          </p>
        </div>
      </div>

      {/* Tailwind animation for subtle glow */}
      <style jsx>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.5s ease-out;
        }
        @keyframes textReveal {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-text-reveal {
          animation: textReveal 0.6s ease-out;
        }
        @keyframes cardFadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-card-fade-in {
          animation: cardFadeIn 0.4s ease-out;
        }
      `}</style>
    </div>
  );
};

export default Welcome;