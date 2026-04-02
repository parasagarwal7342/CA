import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { LogOut, Bell, Search, Shield } from "lucide-react";
import { Input } from "@/components/ui/input";

export function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="h-16 border-b bg-background flex items-center justify-between px-6 shrink-0 z-10 sticky top-0">
      <div className="flex items-center flex-1">
        <div className="relative w-96 hidden md:flex items-center">
          <Search className="absolute left-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            type="search" 
            placeholder="Quantum Search across documents, clients, entities..." 
            className="w-full pl-9 bg-muted/50 border-none focus-visible:ring-primary/20"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20">
          <Shield className="h-3.5 w-3.5 text-secondary" />
          <span className="text-xs font-mono text-secondary-foreground font-medium text-secondary">
            QKD: {user?.quantumKeyId || "0x9F4...2E1"}
          </span>
        </div>
        
        <Button variant="ghost" size="icon" className="relative text-foreground/70 hover:text-foreground">
          <Bell className="h-5 w-5" />
          <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-primary ring-2 ring-background" />
        </Button>
        
        <div className="h-8 w-[1px] bg-border mx-1" />
        
        <Button variant="ghost" size="sm" onClick={logout} className="text-muted-foreground hover:text-destructive">
          <LogOut className="h-4 w-4 mr-2" />
          Disconnect
        </Button>
      </div>
    </header>
  );
}
