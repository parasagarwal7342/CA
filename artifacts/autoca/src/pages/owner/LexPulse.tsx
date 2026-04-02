import React from 'react';
import { PortalLayout } from "@/components/layout/PortalLayout";

export default function OwnerLexPulse() {
  return (
    <PortalLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">LexPulse Configuration</h1>
          <p className="text-muted-foreground mt-1">Manage global regulatory feeds and AI extraction rules</p>
        </div>
        <div className="bg-card border border-card-border rounded-xl p-12 shadow-sm text-center">
          <div className="text-4xl mb-4">📰</div>
          <h2 className="text-xl font-semibold text-card-foreground">Feed Orchestrator</h2>
          <p className="text-muted-foreground mt-2 max-w-md mx-auto">
            Synchronizing with CBDT, GSTN, and MCA official endpoints.
          </p>
        </div>
      </div>
    </PortalLayout>
  );
}