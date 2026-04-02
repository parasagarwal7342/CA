import React from 'react';
import { PortalLayout } from "@/components/layout/PortalLayout";

export default function GenericPage({ title }: { title: string }) {
  return (
    <PortalLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{title}</h1>
          <p className="text-muted-foreground mt-1">Platform component under active development</p>
        </div>
        <div className="bg-card border border-card-border rounded-xl p-12 shadow-sm text-center">
          <div className="text-4xl mb-4">🏗️</div>
          <h2 className="text-xl font-semibold text-card-foreground">Sovereign Engine Optimizing...</h2>
          <p className="text-muted-foreground mt-2 max-w-md mx-auto">
            This module is currently initializing its neural pathways. Please check back later.
          </p>
        </div>
      </div>
    </PortalLayout>
  );
}
