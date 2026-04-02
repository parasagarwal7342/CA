import React from 'react';
import { PortalLayout } from "@/components/layout/PortalLayout";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function FirmReports() {
  const data = [
    { name: 'Q1', target: 4000, actual: 2400 },
    { name: 'Q2', target: 3000, actual: 1398 },
    { name: 'Q3', target: 2000, actual: 9800 },
    { name: 'Q4', target: 2780, actual: 3908 },
  ];

  return (
    <PortalLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Aggregated Reports</h1>
          <p className="text-muted-foreground mt-1">Firm-wide performance and compliance reporting</p>
        </div>

        <div className="bg-card border border-card-border rounded-xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-6 text-card-foreground">Quarterly Compliance Targets vs Actuals</h3>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))'}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                  itemStyle={{ color: 'hsl(var(--card-foreground))' }}
                />
                <Bar dataKey="target" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="actual" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}