import React from 'react';
import { PortalLayout } from "@/components/layout/PortalLayout";
import { StatCard } from "@/components/ui/StatCard";
import { Building2, Users, FileBarChart, ShieldAlert } from "lucide-react";

export default function FirmDashboard() {
  return (
    <PortalLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Firm Analytics</h1>
          <p className="text-muted-foreground mt-1">Aggregated performance and risk overview</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Active CAs"
            value="24"
            icon={<Users className="h-5 w-5" />}
          />
          <StatCard
            title="Total Client Entities"
            value="1,450"
            icon={<Building2 className="h-5 w-5" />}
            trend={{ value: 8.4, isPositive: true }}
          />
          <StatCard
            title="Avg Compliance Score"
            value="88"
            icon={<FileBarChart className="h-5 w-5" />}
            trend={{ value: 2.1, isPositive: true }}
          />
          <StatCard
            title="High Risk Clients"
            value="32"
            icon={<ShieldAlert className="h-5 w-5" />}
            description="Requires partner review"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-card border border-card-border rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-4 text-card-foreground">CA Performance</h3>
            <div className="space-y-4">
              {[
                { name: "Arjun Mehta", clients: 85, score: 92 },
                { name: "Priya Sharma", clients: 64, score: 89 },
                { name: "Rahul Desai", clients: 72, score: 85 },
              ].map((ca, i) => (
                <div key={i} className="flex justify-between items-center p-3 border border-border rounded-lg bg-background">
                  <div>
                    <p className="font-medium text-sm">{ca.name}</p>
                    <p className="text-xs text-muted-foreground">{ca.clients} Managed Entities</p>
                  </div>
                  <div className="text-right">
                    <p className="font-medium text-sm text-primary">{ca.score} Avg Score</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-card border border-card-border rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-4 text-card-foreground">Recent Firm Activity</h3>
            <div className="space-y-4">
              {[
                { action: "Quarterly Audit Completed", details: "TechCorp Ltd - Handled by Priya Sharma", time: "2 hours ago" },
                { action: "High Risk Flag Triggered", details: "Acme Industries - Unusual offshore transfers", time: "5 hours ago" },
                { action: "New Entity Onboarded", details: "Wayne Enterprises assigned to Arjun Mehta", time: "1 day ago" },
              ].map((act, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div className="w-2 h-2 mt-1.5 rounded-full bg-secondary shrink-0" />
                  <div>
                    <p className="text-sm font-medium">{act.action}</p>
                    <p className="text-xs text-muted-foreground">{act.details}</p>
                    <p className="text-[10px] text-muted-foreground/60 mt-1">{act.time}</p>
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