import React from 'react';
import { PortalLayout } from "@/components/layout/PortalLayout";
import { StatCard } from "@/components/ui/StatCard";
import { ShieldCheck, Receipt, Building, FileBarChart } from "lucide-react";

export default function Compliance() {
  return (
    <PortalLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Compliance Computation</h1>
          <p className="text-muted-foreground mt-1">Real-time tax and deduction breakdown</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Taxable Income"
            value="₹63,00,000"
            icon={<FileBarChart className="h-5 w-5" />}
          />
          <StatCard
            title="Estimated Tax"
            value="₹18,90,000"
            icon={<Receipt className="h-5 w-5" />}
          />
          <StatCard
            title="Total Deductions"
            value="₹1,50,000"
            icon={<Building className="h-5 w-5" />}
          />
          <StatCard
            title="Health Score"
            value="94/100"
            icon={<ShieldCheck className="h-5 w-5" />}
            description="Optimal"
          />
        </div>

        <div className="bg-card border border-card-border rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-6 text-card-foreground">Deductions Panel</h3>
          <div className="space-y-4">
            <div className="flex justify-between p-4 border rounded-lg bg-background">
              <div>
                <div className="font-semibold">Section 80C</div>
                <div className="text-sm text-muted-foreground">PPF, EPF, ELSS, LIC</div>
              </div>
              <div className="font-mono font-medium text-lg">₹1,50,000</div>
            </div>
            <div className="flex justify-between p-4 border rounded-lg bg-background">
              <div>
                <div className="font-semibold">Section 80D</div>
                <div className="text-sm text-muted-foreground">Medical Insurance Premium</div>
              </div>
              <div className="font-mono font-medium text-lg">₹25,000</div>
            </div>
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}