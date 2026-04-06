import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { LogOut, Bell, Search, Shield } from "lucide-react";
import { Input } from "@/components/ui/input";

export function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="h-16 border-b border-border bg-white/80 backdrop-blur-md flex items-center justify-between px-6 shrink-0 z-10 sticky top-0 shadow-sm shadow-slate-200/50">
      <div className="flex items-center flex-1">
        <div className="relative w-[480px] hidden md:flex items-center group">
          <Search className="absolute left-4 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <Input 
            type="search" 
            placeholder="Quantum Search across documents, clients, entities..." 
            className="w-full pl-11 h-11 bg-muted/40 border-none rounded-full text-sm font-medium focus-visible:ring-2 focus-visible:ring-primary/20 transition-all placeholder:text-muted-foreground/60"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-6">
        <div className="hidden lg:flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-secondary/5 border border-secondary/10 shadow-inner">
          <Shield className="h-3.5 w-3.5 text-secondary animate-pulse" />
          <span className="text-[10px] font-black text-secondary-foreground tracking-[0.1em] uppercase">
            QKD: {user?.quantumKeyId || "QK-2236E8A5"}
          </span>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-primary hover:bg-primary/5 rounded-full transition-all">
            <Bell className="h-5 w-5" />
            <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-primary ring-2 ring-white" />
          </Button>
        </div>
        
        <div className="h-8 w-[1px] bg-border/60 mx-1" />
        
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={logout} 
          className="text-muted-foreground hover:text-destructive hover:bg-destructive/5 font-bold text-xs uppercase tracking-widest transition-all px-4"
        >
          <LogOut className="h-4 w-4 mr-2" />
          Disconnect
        </Button>
      </div>
    </header>
  );
}
