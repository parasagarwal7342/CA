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
    <div className="flex h-screen w-64 flex-col bg-sidebar border-r border-sidebar-border">
      <div className="flex h-16 items-center px-6 border-b border-sidebar-border gap-3">
        <div className="h-8 w-8 rounded bg-sidebar-primary flex items-center justify-center text-sidebar-primary-foreground font-bold text-xl">
          AC
        </div>
        <span className="text-sidebar-foreground font-bold text-lg tracking-wide">
          AutoCA <span className="text-sidebar-primary">4.0</span>
        </span>
      </div>
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-1 px-3">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href}>
              <span
                className={cn(
                  "group flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors cursor-pointer",
                  location === item.href
                    ? "bg-sidebar-accent text-sidebar-primary"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                )}
              >
                <item.icon
                  className={cn(
                    "mr-3 h-5 w-5 flex-shrink-0 transition-colors",
                    location === item.href
                      ? "text-sidebar-primary"
                      : "text-sidebar-foreground/50 group-hover:text-sidebar-foreground"
                  )}
                  aria-hidden="true"
                />
                {item.title}
              </span>
            </Link>
          ))}
        </nav>
      </div>
      <div className="border-t border-sidebar-border p-4">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-sidebar-accent flex items-center justify-center text-sidebar-primary font-bold border border-sidebar-border">
            {user.name?.charAt(0) || "U"}
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-sidebar-foreground">{user.name || "User"}</span>
            <span className="text-xs text-sidebar-foreground/60 uppercase tracking-wider">{user.role}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
