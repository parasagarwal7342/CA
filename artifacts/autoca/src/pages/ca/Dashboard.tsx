import React from 'react';
import { PortalLayout } from "@/components/layout/PortalLayout";
import { StatCard } from "@/components/ui/StatCard";
import { Users, FileSearch, CheckCircle, AlertTriangle } from "lucide-react";

export default function CADashboard() {
  return (
    <PortalLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Professional Overview</h1>
          <p className="text-muted-foreground mt-1">Client management and review queue</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Total Clients"
            value="128"
            icon={<Users className="h-5 w-5" />}
            trend={{ value: 5, isPositive: true }}
          />
          <StatCard
            title="Pending Reviews"
            value="42"
            icon={<FileSearch className="h-5 w-5" />}
          />
          <StatCard
            title="Approved (This Month)"
            value="356"
            icon={<CheckCircle className="h-5 w-5" />}
            trend={{ value: 12, isPositive: true }}
          />
          <StatCard
            title="Flagged Items"
            value="14"
            icon={<AlertTriangle className="h-5 w-5" />}
            description="Requires attention"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-card border border-card-border rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-4 text-card-foreground">Priority Reviews</h3>
            <div className="space-y-3">
              {[1, 2, 3].map(i => (
                <div key={i} className="flex justify-between items-center p-3 border border-border rounded-lg hover:border-primary/30 transition-colors bg-background">
                  <div>
                    <p className="font-medium text-sm">TechCorp Q3 Filings</p>
                    <p className="text-xs text-muted-foreground">High Risk • 45% AI Confidence</p>
                  </div>
                  <button className="text-primary text-sm font-medium hover:underline">Review</button>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-card border border-card-border rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-4 text-card-foreground">Client Health Monitor</h3>
            <div className="space-y-3">
              {['Acme Industries', 'Stark Logistics', 'Wayne Enterprises'].map((client, i) => (
                <div key={i} className="flex justify-between items-center p-3 border border-border rounded-lg bg-background">
                  <span className="font-medium text-sm">{client}</span>
                  <span className={`text-xs px-2 py-1 rounded-full ${i === 0 ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'}`}>
                    {i === 0 ? 'Action Needed' : 'Healthy'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}