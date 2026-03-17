import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import logo from "@/assets/bioharvest-logo.png";

const particles = Array.from({ length: 35 }).map((_, i) => ({
  id: i,
  left: `${((i * 37.3 + 11) % 97) + 1}%`,
  delay: `${((i * 1.7 + 0.5) % 12).toFixed(1)}s`,
  duration: `${(((i * 3.1) % 10) + 10).toFixed(1)}s`,
  size: `${(((i * 2.3) % 6) + 4).toFixed(0)}px`,
  opacity: `${(((i * 0.17) % 0.5) + 0.4).toFixed(2)}`,
}));

const Login = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isExiting, setIsExiting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsExiting(true);
    setTimeout(() => navigate("/dashboard"), 300);
  };

  return (
    <div className="relative flex min-h-screen bg-gradient-to-b from-background to-green-50/50 overflow-hidden">

      <style>{`
        .particle {
          position: absolute;
          bottom: -20px;
          border-radius: 50%;
          animation: floatUp linear infinite;
        }

        @keyframes floatUp {
          0% {
            transform: translateY(0) translateX(0px);
            opacity: 0;
          }
          10% {
            opacity: 1;
          }
          50% {
            transform: translateY(-60vh) translateX(30px);
          }
          75% {
            transform: translateY(-90vh) translateX(-20px);
          }
          100% {
            transform: translateY(-120vh) translateX(10px);
            opacity: 0;
          }
        }
      `}</style>

      {/* PARTICLE BACKGROUND */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {particles.map((p) => (
          <span
            key={p.id}
            className="particle"
            style={{
              left: p.left,
              animationDelay: p.delay,
              animationDuration: p.duration,
              width: p.size,
              height: p.size,
              background: `rgba(34, 197, 94, ${p.opacity})`,
            }}
          />
        ))}
      </div>

      {/* LEFT PANEL */}
      <div className="relative w-1/2 hidden lg:flex items-center justify-center bg-green-50/30 p-8">
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold text-green-700">
            Visualize Methane Flow in Real Time
          </h2>
          <p className="text-lg text-muted-foreground max-w-sm mx-auto">
            From sensors to dashboard — see your collection and safety insights at a glance.
          </p>
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="flex w-full lg:w-1/2 items-center justify-center p-8">
        <Card
          className={`w-full max-w-lg h-[700px] flex flex-col justify-center transition-all duration-500 ${
            isExiting
              ? "opacity-0 translate-y-4"
              : "opacity-100 translate-y-0 animate-in slide-in-from-bottom-4 duration-700"
          }`}
        >
          <CardHeader className="flex flex-col items-center gap-6 pb-6">
            <img
              src={logo}
              alt="BioHarvest logo"
              className="h-24 w-24 animate-in zoom-in-50 duration-500"
            />
            <h1 className="text-3xl font-bold text-foreground animate-in fade-in duration-500 animation-delay-200">
              BioHarvest
            </h1>
            <p className="text-sm text-muted-foreground animate-in fade-in duration-500 animation-delay-300">
              Smart CH₄ Collection System
            </p>
          </CardHeader>

          {/* Tabs */}
          <div className="flex justify-center mb-8 border-b border-border animate-in fade-in duration-500 animation-delay-400">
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

          <CardContent className="space-y-6 p-8 flex flex-col justify-between flex-1 animate-in fade-in duration-500 animation-delay-500">
            <form
              onSubmit={handleSubmit}
              className="space-y-5 flex flex-col justify-center flex-1"
            >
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
                  <Label htmlFor="confirmPassword">
                    Confirm Password
                  </Label>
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