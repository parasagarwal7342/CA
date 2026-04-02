import React from 'react';
import { PortalLayout } from "@/components/layout/PortalLayout";
import { StatCard } from "@/components/ui/StatCard";
import { Server, Shield, Database, Activity } from "lucide-react";

export default function OwnerDashboard() {
  return (
    <PortalLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Global System Health</h1>
          <p className="text-muted-foreground mt-1">Super-admin overview of Sovereign Network</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Active Tenants (Firms)"
            value="142"
            icon={<Server className="h-5 w-5" />}
          />
          <StatCard
            title="Total System Users"
            value="14,589"
            icon={<Users className="h-5 w-5" />}
            trend={{ value: 12.4, isPositive: true }}
          />
          <StatCard
            title="Data Processed"
            value="84.2 TB"
            icon={<Database className="h-5 w-5" />}
          />
          <StatCard
            title="System Uptime"
            value="99.999%"
            icon={<Activity className="h-5 w-5" />}
            description="All nodes operational"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-card border border-card-border rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-4 text-card-foreground">Tenant Health</h3>
            <div className="space-y-4">
              {[
                { name: "Deloitte India", status: "Optimal", users: 1450 },
                { name: "PwC Regional", status: "Optimal", users: 890 },
                { name: "KPMG Associates", status: "Warning", users: 1200 },
              ].map((tenant, i) => (
                <div key={i} className="flex justify-between items-center p-3 border border-border rounded-lg bg-background">
                  <div>
                    <p className="font-medium text-sm">{tenant.name}</p>
                    <p className="text-xs text-muted-foreground">{tenant.users} Users</p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full ${tenant.status === 'Optimal' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-500 border border-amber-500/20'}`}>
                    {tenant.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-card border border-card-border rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-4 text-card-foreground">Security Events</h3>
            <div className="space-y-4">
              {[
                { event: "Quantum Key Rotation", details: "Global rotation completed", time: "1 hour ago" },
                { event: "Failed Authentication Surge", details: "Node APAC-4 mitigations engaged", time: "4 hours ago" },
                { event: "AI Model Weights Updated", details: "Tax prediction accuracy improved", time: "1 day ago" },
              ].map((ev, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="w-8 h-8 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                    <Shield className="w-4 h-4 text-secondary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{ev.event}</p>
                    <p className="text-xs text-muted-foreground">{ev.details}</p>
                    <p className="text-[10px] text-muted-foreground/60 mt-1">{ev.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}

function Users(props: any) {
  return <Shield {...props} />; // Placeholder
}