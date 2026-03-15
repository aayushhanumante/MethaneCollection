import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import logo from "@/assets/bioharvest-logo.png";

const ParticleBackground = () => {
  const particles = Array.from({ length: 25 });
  return (
    <div className="relative w-full h-full overflow-hidden">
      {particles.map((_, i) => (
        <div
          key={i}
          className={`absolute w-2 h-2 bg-green-400 rounded-full animate-particle`}
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${2 + Math.random() * 3}s`,
          }}
        />
      ))}
      <style jsx>{`
        @keyframes particleMove {
          0% { transform: translateY(0) translateX(0); opacity: 0.5; }
          50% { transform: translateY(-20px) translateX(10px); opacity: 1; }
          100% { transform: translateY(0) translateX(0); opacity: 0.5; }
        }
        .animate-particle {
          animation-name: particleMove;
          animation-iteration-count: infinite;
          animation-timing-function: ease-in-out;
        }
      `}</style>
    </div>
  );
};

const Login = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isExiting, setIsExiting] = useState(false);

  const triggerDeconstruction = () => {
    setIsExiting(true);
    setTimeout(() => navigate("/dashboard"), 800);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    triggerDeconstruction();
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-b from-background to-green-50 overflow-hidden">

      {/* LEFT PANEL */}
      <div className="relative w-1/2 hidden lg:flex items-center justify-center bg-green-50/30 p-8">
        <div className="absolute inset-0">
          <ParticleBackground />
        </div>
        <div className="relative text-center space-y-4 z-10">
          <h2 className="text-3xl font-bold text-green-700">
            Visualize Methane Flow in Real Time
          </h2>
          <p className="text-lg text-muted-foreground max-w-sm mx-auto">
            From sensors to dashboard — see your collection and safety insights at a glance.
          </p>
        </div>
      </div>

      {/* RIGHT PANEL: taller and slightly wider card */}
      <div className="flex w-full lg:w-1/2 items-center justify-center p-8">
        <Card
          className={`w-full max-w-lg h-[700px] flex flex-col justify-center transition-all duration-700 ease-in-out ${
            isExiting
              ? "bg-transparent border-transparent shadow-none"
              : "shadow-lg border-border/50 animate-in fade-in duration-1000"
          }`}
        >
          <CardHeader className="flex flex-col items-center gap-6 pb-6">
            <img src={logo} alt="BioHarvest logo" className="h-24 w-24" />
            <h1 className="text-3xl font-bold text-foreground">BioHarvest</h1>
            <p className="text-sm text-muted-foreground">Smart CH₄ Collection System</p>
          </CardHeader>

          {/* Tabs */}
          <div className="flex justify-center mb-8 border-b border-border">
            <button
              className={`px-6 py-3 font-medium transition-colors ${
                tab === "signin"
                  ? "border-b-2 border-green-500 text-green-600"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              onClick={() => setTab("signin")}
            >
              Sign In
            </button>
            <button
              className={`px-6 py-3 font-medium transition-colors ${
                tab === "register"
                  ? "border-b-2 border-green-500 text-green-600"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              onClick={() => setTab("register")}
            >
              Register
            </button>
          </div>

          <CardContent className="space-y-6 p-8 flex flex-col justify-between flex-1">
            <form onSubmit={handleSubmit} className="space-y-5 flex flex-col justify-center flex-1">
              <div className="space-y-3">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-12"
                />
              </div>

              <div className="space-y-3">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-12"
                />
              </div>

              {tab === "register" && (
                <div className="space-y-3">
                  <Label htmlFor="confirmPassword">Confirm Password</Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="h-12"
                  />
                </div>
              )}

              <Button
                type="submit"
                className="w-full mt-4 py-4 text-lg transition-transform duration-300 hover:scale-105 hover:shadow-md"
              >
                {tab === "signin" ? "Sign In" : "Register"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Login;