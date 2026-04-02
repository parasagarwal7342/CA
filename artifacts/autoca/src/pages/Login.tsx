import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Fingerprint, Shield, Zap, TrendingUp, Lock, FileCheck, Brain } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const DEMO_USERS = [
  { label: "Consumer", email: "consumer@autoca.in", password: "consumer123", role: "consumer" },
  { label: "CA", email: "ca@autoca.in", password: "ca123", role: "ca" },
  { label: "Firm", email: "firm@autoca.in", password: "firm123", role: "firm" },
  { label: "Owner", email: "owner@autoca.in", password: "owner123", role: "owner" },
];

const FEATURES = [
  { icon: FileCheck, label: "One-Click AI Filing", desc: "Gemini-powered document extraction" },
  { icon: Shield, label: "Sovereign Security", desc: "Quantum identity & blockchain ledger" },
  { icon: TrendingUp, label: "Financial Intelligence", desc: "Real-time compliance & tax engine" },
  { icon: Brain, label: "Agentic AI", desc: "Multi-agent orchestration system" },
];

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isBiometric, setIsBiometric] = useState(false);
  const [, setLocation] = useLocation();
  const { login } = useAuth();

  const doLogin = (emailVal: string, role: string, name: string) => {
    setIsLoading(true);
    setTimeout(() => {
      login("mock_token_" + Date.now(), {
        id: 1,
        email: emailVal,
        name,
        role: role as "consumer" | "ca" | "firm" | "owner",
        quantumKeyId: "QK-" + Math.random().toString(16).slice(2, 10).toUpperCase(),
      });
      if (role === "consumer") setLocation("/dashboard");
      else if (role === "ca") setLocation("/ca/dashboard");
      else if (role === "firm") setLocation("/firm/dashboard");
      else if (role === "owner") setLocation("/owner/dashboard");
      setIsLoading(false);
    }, 1400);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    let role = "consumer";
    let name = "Consumer User";
    if (email.includes("ca@")) { role = "ca"; name = "CA Vikram Malhotra"; }
    else if (email.includes("firm@")) { role = "firm"; name = "Mehta & Associates"; }
    else if (email.includes("owner@")) { role = "owner"; name = "Platform Owner"; }
    doLogin(email, role, name);
  };

  const handleBiometric = () => {
    setIsBiometric(true);
    setTimeout(() => {
      doLogin("owner@autoca.in", "owner", "Platform Owner");
    }, 2800);
  };

  const handleDemoClick = (user: typeof DEMO_USERS[0]) => {
    setEmail(user.email);
    setPassword(user.password);
    doLogin(user.email, user.role, user.label + " User");
  };

  return (
    <div className="min-h-screen flex">
      {/* LEFT PANEL — Royal Navy brand panel */}
      <div
        className="hidden lg:flex flex-col justify-between w-[46%] p-12 relative overflow-hidden"
        style={{ background: "linear-gradient(145deg, #172E5A 0%, #1a3a6e 60%, #1e3f7a 100%)" }}
      >
        {/* Subtle geometric background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full border border-amber-400/40 -translate-y-1/2 translate-x-1/2" />
          <div className="absolute top-0 right-0 w-72 h-72 rounded-full border border-amber-400/30 -translate-y-1/3 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full border border-purple-400/30 translate-y-1/2 -translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-56 h-56 rounded-full border border-purple-400/20 translate-y-1/3 -translate-x-1/4" />
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full"
            style={{
              backgroundImage: "radial-gradient(circle at 2px 2px, rgba(201,162,39,0.08) 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        {/* Logo */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center"
              style={{ background: "rgba(201,162,39,0.15)", border: "1.5px solid rgba(201,162,39,0.4)" }}
            >
              <Shield className="w-6 h-6" style={{ color: "#C9A227" }} />
            </div>
            <div>
              <span className="text-white text-xl font-bold tracking-tight">AutoCA</span>
              <span className="ml-1.5 text-lg font-bold" style={{ color: "#C9A227" }}>4.0</span>
            </div>
          </div>
          <p className="text-xs tracking-widest uppercase mt-1" style={{ color: "rgba(201,162,39,0.7)" }}>
            Sovereign Financial Intelligence
          </p>
        </div>

        {/* Features */}
        <div className="relative z-10 space-y-6">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.12 + 0.2 }}
              className="flex items-start gap-4"
            >
              <div
                className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{ background: "rgba(201,162,39,0.12)", border: "1px solid rgba(201,162,39,0.25)" }}
              >
                <f.icon className="w-5 h-5" style={{ color: "#C9A227" }} />
              </div>
              <div>
                <p className="text-white font-semibold text-sm">{f.label}</p>
                <p className="text-sm mt-0.5" style={{ color: "rgba(255,255,255,0.55)" }}>{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom badge */}
        <div className="relative z-10">
          <div
            className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs"
            style={{ background: "rgba(201,162,39,0.1)", border: "1px solid rgba(201,162,39,0.2)", color: "rgba(201,162,39,0.85)" }}
          >
            <Lock className="w-3 h-3" />
            <span>256-bit Quantum-grade Encryption</span>
          </div>
        </div>
      </div>

      {/* RIGHT PANEL — Login form on white */}
      <div className="flex-1 flex items-center justify-center bg-background px-6 py-12">
        <div className="w-full max-w-sm">

          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-10">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center"
              style={{ background: "hsl(218,58%,20%)" }}
            >
              <Shield className="w-5 h-5 text-amber-400" />
            </div>
            <span className="text-foreground font-bold text-lg">AutoCA <span className="text-amber-600">4.0</span></span>
          </div>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <h2 className="text-2xl font-bold text-foreground mb-1">Welcome back</h2>
            <p className="text-sm text-muted-foreground mb-8">Sign in to access your sovereign portal</p>

            <AnimatePresence mode="wait">
              {!isBiometric ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  onSubmit={handleLogin}
                  className="space-y-5"
                >
                  <div className="space-y-1.5">
                    <Label htmlFor="email" className="text-sm font-medium text-foreground">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="entity@autoca.in"
                      required
                      className="h-11 bg-white border-border focus-visible:ring-2 focus-visible:ring-amber-500/30 focus-visible:border-amber-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="password" className="text-sm font-medium text-foreground">Password</Label>
                      <button type="button" className="text-xs text-amber-700 hover:text-amber-600 font-medium">
                        Forgot password?
                      </button>
                    </div>
                    <Input
                      id="password"
                      type="password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      required
                      className="h-11 bg-white border-border focus-visible:ring-2 focus-visible:ring-amber-500/30 focus-visible:border-amber-500"
                    />
                  </div>

                  <Button
                    type="submit"
                    className="w-full h-11 font-semibold text-sm"
                    style={{ background: "hsl(218,58%,20%)", color: "hsl(43,55%,88%)" }}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <span className="flex items-center gap-2">
                        <motion.span
                          animate={{ rotate: 360 }}
                          transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                          className="w-4 h-4 border-2 border-current border-t-transparent rounded-full inline-block"
                        />
                        Authenticating...
                      </span>
                    ) : "Sign In"}
                  </Button>

                  <div className="relative my-1">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-border" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-background px-3 text-muted-foreground">or</span>
                    </div>
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    className="w-full h-11 border-border hover:border-amber-400 hover:bg-amber-50 transition-all text-foreground text-sm font-medium"
                    onClick={handleBiometric}
                  >
                    <Fingerprint className="mr-2 h-4 w-4 text-amber-600" />
                    Biometric Authentication
                  </Button>
                </motion.form>
              ) : (
                <motion.div
                  key="biometric"
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-10 space-y-5"
                >
                  <div className="relative">
                    <motion.div
                      animate={{ scale: [1, 1.25, 1], opacity: [0.3, 0.6, 0.3] }}
                      transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                      className="absolute inset-0 rounded-full"
                      style={{ background: "hsl(43,80%,42%,0.2)" }}
                    />
                    <div
                      className="w-24 h-24 rounded-full flex items-center justify-center relative"
                      style={{ background: "hsl(218,58%,20%,0.06)", border: "2px solid hsl(218,58%,20%,0.15)" }}
                    >
                      <Fingerprint className="w-12 h-12" style={{ color: "hsl(218,58%,25%)" }} />
                    </div>
                    <motion.div
                      animate={{ y: [0, 88, 0] }}
                      transition={{ repeat: Infinity, duration: 1.6, ease: "linear" }}
                      className="absolute top-0 left-2 right-2 h-0.5 rounded"
                      style={{ background: "linear-gradient(90deg, transparent, hsl(43,80%,42%), transparent)" }}
                    />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-semibold text-foreground">Verifying Identity</p>
                    <p className="text-xs text-muted-foreground mt-1">Place your finger on the sensor</p>
                    <div className="flex items-center justify-center gap-1 mt-3">
                      {[0, 1, 2].map(i => (
                        <motion.div
                          key={i}
                          animate={{ opacity: [0.3, 1, 0.3] }}
                          transition={{ repeat: Infinity, duration: 1.2, delay: i * 0.2 }}
                          className="w-1.5 h-1.5 rounded-full"
                          style={{ background: "hsl(43,80%,42%)" }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Demo quick-access */}
            <div className="mt-8 pt-6 border-t border-border">
              <p className="text-xs font-medium text-muted-foreground mb-3 text-center uppercase tracking-wide">
                Quick Demo Access
              </p>
              <div className="grid grid-cols-2 gap-2">
                {DEMO_USERS.map(u => (
                  <button
                    key={u.role}
                    onClick={() => handleDemoClick(u)}
                    disabled={isLoading}
                    className="text-left px-3 py-2.5 rounded-lg border transition-all text-xs font-medium group disabled:opacity-50"
                    style={{
                      borderColor: "hsl(220,18%,88%)",
                      background: "white",
                      color: "hsl(218,65%,14%)",
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(43,80%,42%)";
                      (e.currentTarget as HTMLButtonElement).style.background = "hsl(43,80%,42%,0.05)";
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLButtonElement).style.borderColor = "hsl(220,18%,88%)";
                      (e.currentTarget as HTMLButtonElement).style.background = "white";
                    }}
                  >
                    <span
                      className="block text-xs font-bold mb-0.5"
                      style={{ color: "hsl(218,58%,25%)" }}
                    >
                      {u.label}
                    </span>
                    <span className="text-muted-foreground font-normal truncate block">{u.email}</span>
                  </button>
                ))}
              </div>
            </div>

            <p className="mt-6 text-center text-xs text-muted-foreground flex items-center justify-center gap-1">
              <Zap className="w-3 h-3 text-amber-500" />
              Secured by AutoCA Sovereign Network
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
