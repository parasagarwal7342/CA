import React from 'react';
import { PortalLayout } from "@/components/layout/PortalLayout";
import { Badge } from "@/components/ui/badge";

export default function LexPulse() {
  const updates = [
    { id: 1, source: 'CBDT', title: 'New guidelines on Section 194R TDS', impact: 'HIGH', date: 'Oct 15, 2023', category: 'TAX' },
    { id: 2, source: 'GSTN', title: 'Mandatory e-invoicing for turnover > 5Cr', impact: 'CRITICAL', date: 'Oct 12, 2023', category: 'COMPLIANCE' },
    { id: 3, source: 'MCA', title: 'Extension of AGM timeline for FY 22-23', impact: 'MEDIUM', date: 'Oct 10, 2023', category: 'CORPORATE' },
    { id: 4, source: 'RBI', title: 'Revised limits for LRS remittances', impact: 'LOW', date: 'Oct 5, 2023', category: 'FINANCE' },
  ];

  return (
    <PortalLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground font-serif">LexPulse</h1>
          <p className="text-muted-foreground mt-1">Regulatory Intelligence Feed</p>
        </div>

        <div className="grid gap-6">
          {updates.map(update => (
            <div key={update.id} className="bg-card border border-card-border rounded-xl p-6 shadow-sm hover:border-primary/50 transition-colors">
              <div className="flex justify-between items-start mb-4">
                <div className="flex gap-3 items-center">
                  <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">{update.source}</Badge>
                  <span className="text-sm text-muted-foreground">{update.date}</span>
                </div>
                <Badge variant="outline" className={
                  update.impact === 'CRITICAL' ? 'bg-red-500/10 text-red-600 border-red-500/20' :
                  update.impact === 'HIGH' ? 'bg-amber-500/10 text-amber-600 border-amber-500/20' :
                  update.impact === 'MEDIUM' ? 'bg-blue-500/10 text-blue-600 border-blue-500/20' :
                  'bg-green-500/10 text-green-600 border-green-500/20'
                }>{update.impact}</Badge>
              </div>
              <h2 className="text-xl font-semibold font-serif text-card-foreground mb-2">{update.title}</h2>
              <p className="text-muted-foreground">AutoCA neural analysis indicates this change affects your current compliance posture regarding {update.category.toLowerCase()} filings.</p>
            </div>
          ))}
        </div>
      </div>
    </PortalLayout>
  );
}