import React from 'react';
import { PortalLayout } from "@/components/layout/PortalLayout";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, X, FileText } from "lucide-react";

export default function Flagged() {
  const queue = [
    { id: 1, client: "TechCorp Ltd", filename: "Invoice_Suspicious_001.pdf", amount: "₹12,50,000", confidence: "42%", reason: "GST mismatch with registry" },
    { id: 2, client: "Acme Corp", filename: "Expense_Claim_Misc.pdf", amount: "₹45,000", confidence: "68%", reason: "Uncategorized substantial expense" },
    { id: 3, client: "Wayne Enterprises", filename: "Cross_Border_Transfer.pdf", amount: "$50,000", confidence: "55%", reason: "LRS limit threshold approach" },
  ];

  return (
    <PortalLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Review Queue</h1>
          <p className="text-muted-foreground mt-1">AI-flagged anomalies requiring expert verification</p>
        </div>

        <div className="space-y-4">
          {queue.map(item => (
            <div key={item.id} className="bg-card border border-card-border p-6 rounded-xl shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-amber-500/10 rounded-lg border border-amber-500/20">
                  <FileText className="text-amber-600 h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{item.filename}</h3>
                  <div className="flex items-center gap-3 mt-1 text-sm">
                    <span className="text-muted-foreground">{item.client}</span>
                    <span className="text-muted-foreground">•</span>
                    <span className="font-mono">{item.amount}</span>
                    <span className="text-muted-foreground">•</span>
                    <Badge variant="outline" className="bg-background">AI Confidence: {item.confidence}</Badge>
                  </div>
                  <p className="text-sm text-destructive mt-2 font-medium">Flag Reason: {item.reason}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 md:flex-col lg:flex-row shrink-0">
                <Button variant="outline" className="border-red-500/30 text-red-600 hover:bg-red-500/10 hover:text-red-700">
                  <X className="h-4 w-4 mr-1" /> Reject
                </Button>
                <Button className="bg-emerald-600 text-white hover:bg-emerald-700">
                  <Check className="h-4 w-4 mr-1" /> Approve
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PortalLayout>
  );
}