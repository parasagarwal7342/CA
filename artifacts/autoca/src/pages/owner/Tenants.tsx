import React from 'react';
import { PortalLayout } from "@/components/layout/PortalLayout";

export default function OwnerTenants() {
  return (
    <PortalLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Tenant Management</h1>
          <p className="text-muted-foreground mt-1">Manage CA Firms and organizational nodes</p>
        </div>
        <div className="bg-card border border-card-border rounded-xl p-12 shadow-sm text-center">
          <div className="text-4xl mb-4">🏢</div>
          <h2 className="text-xl font-semibold text-card-foreground">Tenant Controller Offline</h2>
          <p className="text-muted-foreground mt-2 max-w-md mx-auto">
            Super-admin privileges required to provision new organizational nodes.
          </p>
        </div>
      </div>
    </PortalLayout>
  );
}