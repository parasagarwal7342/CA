import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Fingerprint, Shield, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isBiometric, setIsBiometric] = useState(false);
  const [_, setLocation] = useLocation();
  const { login } = useAuth();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate biometric scan or network request
    setTimeout(() => {
      let role = "consumer";
      let name = "Consumer User";
      
      if (email.includes("ca@")) {
        role = "ca";
        name = "CA Professional";
      } else if (email.includes("firm@")) {
        role = "firm";
        name = "Firm Admin";
      } else if (email.includes("owner@")) {
        role = "owner";
        name = "System Owner";
      }

      login("mock_token_" + Date.now(), {
        id: 1,
        email,
        name,
        role: role as any,
        quantumKeyId: "0x" + Math.random().toString(16).slice(2, 10).toUpperCase()
      });
      
      if (role === "consumer") setLocation("/dashboard");
      else if (role === "ca") setLocation("/ca/dashboard");
      else if (role === "firm") setLocation("/firm/dashboard");
      else if (role === "owner") setLocation("/owner/dashboard");
      
      setIsLoading(false);
    }, 1500);
  };

  const handleBiometric = () => {
    setIsBiometric(true);
    setIsLoading(true);
    
    setTimeout(() => {
      setEmail("owner@autoca.in");
      setPassword("owner123");
      handleLogin({ preventDefault: () => {} } as any);
    }, 2500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-sidebar relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/20 blur-[120px] pointer-events-none" />
      
      <div className="w-full max-w-md z-10 relative">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card/5 backdrop-blur-xl border border-card-border/20 rounded-2xl p-8 shadow-2xl relative overflow-hidden"
        >
          {/* Inner subtle glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />

          <div className="text-center mb-8 relative z-10">
            <div className="mx-auto w-16 h-16 bg-primary/10 rounded-xl border border-primary/30 flex items-center justify-center mb-6">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2 tracking-tight">AutoCA <span className="text-primary">4.0</span></h1>
            <p className="text-muted-foreground text-sm">Sovereign Financial Intelligence</p>
          </div>

          <AnimatePresence mode="wait">
            {!isBiometric ? (
              <motion.form 
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                onSubmit={handleLogin} 
                className="space-y-5 relative z-10"
              >
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground/80">Quantum ID / Email</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="entity@autoca.in" 
                    required 
                    className="bg-background/50 border-card-border/30 focus-visible:ring-primary text-foreground"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password" className="text-foreground/80">Neural Passphrase</Label>
                  <Input 
                    id="password" 
                    type="password" 
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required 
                    className="bg-background/50 border-card-border/30 focus-visible:ring-primary text-foreground"
                  />
                </div>
                
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold" disabled={isLoading}>
                  {isLoading ? "Authenticating..." : "Initialize Session"}
                </Button>
                
                <div className="relative my-6">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-card-border/30" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-sidebar px-2 text-muted-foreground">Or connect via</span>
                  </div>
                </div>

                <Button 
                  type="button" 
                  variant="outline" 
                  className="w-full border-card-border/30 hover:bg-primary/10 hover:text-primary transition-all text-foreground"
                  onClick={handleBiometric}
                >
                  <Fingerprint className="mr-2 h-4 w-4" />
                  Biometric Auth
                </Button>
              </motion.form>
            ) : (
              <motion.div 
                key="biometric"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-8 space-y-6 relative z-10"
              >
                <div className="relative">
                  <motion.div 
                    animate={{ 
                      scale: [1, 1.2, 1],
                      opacity: [0.5, 1, 0.5] 
                    }}
                    transition={{ 
                      repeat: Infinity, 
                      duration: 2,
                      ease: "easeInOut" 
                    }}
                    className="absolute inset-0 bg-primary/20 rounded-full blur-xl"
                  />
                  <Fingerprint className="w-24 h-24 text-primary relative z-10" />
                  
                  {/* Scanning line */}
                  <motion.div 
                    animate={{ y: [0, 96, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                    className="absolute top-0 left-0 w-full h-1 bg-secondary shadow-[0_0_10px_rgba(75,0,130,0.8)] z-20"
                  />
                </div>
                <p className="text-primary font-mono text-sm tracking-widest animate-pulse">
                  VERIFYING IDENTITY...
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="mt-8 text-center text-xs text-muted-foreground relative z-10 flex items-center justify-center gap-1">
            <Zap className="w-3 h-3 text-primary" /> Secured by AutoCA Sovereign Network
          </div>
        </motion.div>

        {/* Demo credentials helper */}
        <div className="mt-8 text-center text-xs text-muted-foreground/60 space-y-1 font-mono">
          <p>Demo: consumer@autoca.in / ca@autoca.in</p>
          <p>firm@autoca.in / owner@autoca.in</p>
        </div>
      </div>
    </div>
  );
}
