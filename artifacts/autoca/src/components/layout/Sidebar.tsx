import { Link, useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import {
  LayoutDashboard,
  FileText,
  ShieldCheck,
  Newspaper,
  TrendingUp,
  Scale,
  Bot,
  Users,
  FileSearch,
  Building2,
  Database,
  Fingerprint,
  FileBarChart,
  Network
} from "lucide-react";
import { cn } from "@/lib/utils";

const consumerNav = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Documents", href: "/documents", icon: FileText },
  { title: "Compliance", href: "/compliance", icon: ShieldCheck },
  { title: "LexPulse", href: "/lexpulse", icon: Newspaper },
  { title: "Stocks Terminal", href: "/stocks", icon: TrendingUp },
  { title: "Legal Advisory", href: "/legal", icon: Scale },
  { title: "AI Assistant", href: "/ai-assistant", icon: Bot },
];

const caNav = [
  { title: "Overview", href: "/ca/dashboard", icon: LayoutDashboard },
  { title: "Review Queue", href: "/ca/flagged", icon: FileSearch },
  { title: "Client Vault", href: "/ca/clients", icon: Users },
  { title: "Audit Trail", href: "/ca/blockchain", icon: Fingerprint },
  { title: "CA Assistant", href: "/ca/ai-assistant", icon: Bot },
];

const firmNav = [
  { title: "Firm Analytics", href: "/firm/dashboard", icon: Building2 },
  { title: "User Management", href: "/firm/users", icon: Users },
  { title: "Aggregated Reports", href: "/firm/reports", icon: FileBarChart },
  { title: "Regulatory Updates", href: "/firm/lexpulse", icon: Newspaper },
  { title: "Firm Audit Trail", href: "/firm/blockchain", icon: Fingerprint },
];

const ownerNav = [
  { title: "System Health", href: "/owner/dashboard", icon: Database },
  { title: "All Users", href: "/owner/users", icon: Users },
  { title: "Tenant Management", href: "/owner/tenants", icon: Network },
  { title: "Global Audit", href: "/owner/blockchain", icon: Fingerprint },
  { title: "LexPulse Config", href: "/owner/lexpulse", icon: Newspaper },
];

export function Sidebar() {
  const [location] = useLocation();
  const { user } = useAuth();

  if (!user) return null;

  let navItems = consumerNav;
  if (user.role === "ca") navItems = caNav;
  if (user.role === "firm") navItems = firmNav;
  if (user.role === "owner") navItems = ownerNav;

  return (
    <div className="flex h-screen w-64 flex-col bg-sidebar border-r border-sidebar-border shadow-xl relative z-20">
      <div className="flex h-16 items-center px-6 border-b border-sidebar-border gap-3">
        <div className="h-9 w-9 rounded-lg bg-sidebar-primary flex items-center justify-center text-sidebar-primary-foreground font-bold text-base shadow-lg shadow-sidebar-primary/20 transition-transform hover:scale-105">
          AC
        </div>
        <span className="text-sidebar-foreground font-bold text-lg tracking-tight">
          AutoCA <span className="text-sidebar-primary">4.0</span>
        </span>
      </div>
      
      <div className="flex-1 overflow-y-auto py-6 scrollbar-hide">
        <nav className="space-y-1.5 px-3">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <span
                className={cn(
                  "group flex items-center rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-all duration-200 cursor-pointer relative",
                  location === item.href
                    ? "bg-sidebar-accent text-sidebar-primary shadow-sm"
                    : "text-sidebar-foreground/60 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                )}
              >
                {location === item.href && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 bg-sidebar-accent rounded-lg -z-10"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <item.icon
                  className={cn(
                    "mr-3.5 h-5 w-5 flex-shrink-0 transition-colors duration-200",
                    location === item.href
                      ? "text-sidebar-primary"
                      : "text-sidebar-foreground/40 group-hover:text-sidebar-foreground/70"
                  )}
                  aria-hidden="true"
                />
                <span className="truncate">{item.title}</span>
                {location === item.href && (
                  <div className="ml-auto w-1 h-4 rounded-full bg-sidebar-primary shadow-sm shadow-sidebar-primary/50" />
                )}
              </span>
            </Link>
          ))}
        </nav>
      </div>

      <div className="border-t border-sidebar-border p-5 bg-sidebar-accent/10">
        <div className="flex items-center gap-3.5">
          <div className="h-11 w-11 rounded-full bg-sidebar-primary/20 flex items-center justify-center text-sidebar-primary font-bold border-2 border-sidebar-primary/30 ring-4 ring-sidebar-primary/5 shadow-inner">
            {user.name?.charAt(0) || "U"}
          </div>
          <div className="flex flex-col min-w-0">
            <span className="text-sm font-bold text-sidebar-foreground leading-none truncate mb-1.5">{user.name || "User"}</span>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] text-sidebar-foreground/40 uppercase font-black tracking-widest leading-none px-1.5 py-0.5 rounded bg-sidebar-accent/30">
                {user.role}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
