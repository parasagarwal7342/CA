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
    <div className="min-h-screen flex selection:bg-primary/30">
      {/* LEFT PANEL — Royal Navy brand panel */}
      <div
        className="hidden lg:flex flex-col justify-between w-[46%] p-16 relative overflow-hidden"
        style={{ background: "hsl(var(--sidebar))" }}
      >
        {/* Advanced geometric background pattern */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
            className="absolute -top-[20%] -right-[20%] w-[800px] h-[800px] rounded-[30%] border border-primary/5 bg-primary/[0.02]" 
          />
          <motion.div 
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
            className="absolute -bottom-[10%] -left-[10%] w-[600px] h-[600px] rounded-[40%] border border-primary/5 bg-primary/[0.01]" 
          />
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: "radial-gradient(circle at 2px 2px, hsl(var(--primary)) 1px, transparent 0)",
              backgroundSize: "48px 48px",
            }}
          />
        </div>

        {/* Logo */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10"
        >
          <div className="flex items-center gap-4 mb-3">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-2xl shadow-black/40"
              style={{ background: "rgba(201,162,39,0.1)", border: "1.5px solid rgba(201,162,39,0.3)" }}
            >
              <Shield className="w-8 h-8" style={{ color: "hsl(var(--primary))" }} />
            </div>
            <div className="flex flex-col">
              <div className="flex items-baseline gap-2">
                <span className="text-white text-3xl font-black tracking-tight">AutoCA</span>
                <span className="text-2xl font-black" style={{ color: "hsl(var(--primary))" }}>4.0</span>
              </div>
              <p className="text-[11px] tracking-[0.3em] uppercase font-black opacity-60" style={{ color: "hsl(var(--primary))" }}>
                Sovereign Intelligence
              </p>
            </div>
          </div>
        </motion.div>

        {/* Features */}
        <div className="relative z-10 space-y-10 pl-4">
          {FEATURES.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.15 + 0.3 }}
              className="flex items-center gap-6 group cursor-default"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110 group-hover:bg-primary/20"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                <f.icon className="w-6 h-6 text-primary/80 group-hover:text-primary transition-colors" />
              </div>
              <div>
                <p className="text-white font-black text-lg leading-none mb-2">{f.label}</p>
                <p className="text-sm font-medium opacity-50" style={{ color: "white" }}>{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom badge */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="relative z-10"
        >
          <div
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-widest"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.3)" }}
          >
            <Lock className="w-3.5 h-3.5" />
            <span>256-bit Quantum-grade Encryption</span>
          </div>
        </motion.div>
      </div>

      {/* RIGHT PANEL — Login form on white */}
      <div className="flex-1 flex items-center justify-center bg-[#F8F9FC] px-10 py-16">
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
            <div className="mt-8 pt-6 border-t border-slate-200">
              <p className="text-[10px] font-bold text-slate-400 mb-4 text-center uppercase tracking-[0.15em]">
                Quick Demo Access
              </p>
              <div className="grid grid-cols-2 gap-3">
                {DEMO_USERS.map(u => (
                  <button
                    key={u.role}
                    onClick={() => handleDemoClick(u)}
                    disabled={isLoading}
                    className="text-left px-4 py-3 rounded-xl border transition-all duration-200 disabled:opacity-50 hover:shadow-md hover:-translate-y-0.5"
                    style={{
                      borderColor: "#E2E8F0",
                      background: "white",
                    }}
                  >
                    <span
                      className="block text-xs font-bold mb-0.5"
                      style={{ color: "#1e293b" }}
                    >
                      {u.label}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium truncate block">{u.email}</span>
                  </button>
                ))}
              </div>
            </div>

            <p className="mt-8 text-center text-[10px] text-slate-400 font-medium flex items-center justify-center gap-1.5">
              <span className="text-amber-500">✦</span>
              Secured by AutoCA Sovereign Network
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
