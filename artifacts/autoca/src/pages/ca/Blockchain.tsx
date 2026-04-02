import React from 'react';
import { PortalLayout } from "@/components/layout/PortalLayout";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function Blockchain() {
  const logs = [
    { tx: "0x8f2a...4b9e", block: "14829304", action: "DOC_APPROVED", entity: "CA_JohnDoe", time: "2023-10-24 14:32:01", details: "Approved Q3 Invoice TechCorp" },
    { tx: "0x3e1d...9c2f", block: "14829302", action: "DOC_FLAGGED", entity: "AI_Engine_V4", time: "2023-10-24 14:28:45", details: "Flagged mismatch in GSTIN" },
    { tx: "0x5a7b...1d8c", block: "14829289", action: "DOC_UPLOADED", entity: "Client_TechCorp", time: "2023-10-24 14:15:22", details: "Uploaded 5 documents" },
    { tx: "0x9c4f...2a1e", block: "14829150", action: "COMPLIANCE_RUN", entity: "System", time: "2023-10-24 10:00:00", details: "Generated Q3 Tax Estimates" },
  ];

  return (
    <PortalLayout>
      <div className="space-y-6 font-mono">
        <div>
          <h1 className="text-3xl font-bold text-foreground font-sans">Immutable Audit Trail</h1>
          <p className="text-muted-foreground mt-1 font-sans">Cryptographically secured operational history</p>
        </div>

        <div className="bg-[#0a0f1a] text-emerald-400 p-6 rounded-xl border border-gray-800 shadow-xl overflow-hidden relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500/0 via-emerald-500 to-emerald-500/0 opacity-50" />
          
          <div className="flex justify-between items-center mb-6 border-b border-gray-800/50 pb-4">
            <div className="flex items-center gap-4">
              <div className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-emerald-500/80 tracking-widest text-sm">NETWORK: SOVEREIGN-MAINNET</span>
            </div>
            <div className="relative w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-emerald-500/50" />
              <Input 
                placeholder="Search Tx Hash..." 
                className="pl-9 bg-gray-900/50 border-gray-800 text-emerald-400 placeholder:text-emerald-500/30 focus-visible:ring-emerald-500/30" 
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="grid grid-cols-12 gap-4 text-xs text-emerald-500/50 pb-2 border-b border-gray-800/30 mb-2">
              <div className="col-span-2">TX HASH</div>
              <div className="col-span-2">BLOCK</div>
              <div className="col-span-2">TIMESTAMP</div>
              <div className="col-span-2">ENTITY</div>
              <div className="col-span-4">ACTION & DETAILS</div>
            </div>
            
            {logs.map((log, i) => (
              <div key={i} className="grid grid-cols-12 gap-4 text-sm py-3 hover:bg-emerald-500/5 transition-colors border-b border-gray-800/10">
                <div className="col-span-2 text-emerald-300">{log.tx}</div>
                <div className="col-span-2 text-emerald-500/70">{log.block}</div>
                <div className="col-span-2 text-emerald-500/60">{log.time}</div>
                <div className="col-span-2 text-purple-400/80">{log.entity}</div>
                <div className="col-span-4">
                  <span className="text-white/80 font-bold mr-2">{log.action}</span>
                  <span className="text-emerald-500/60">{log.details}</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-8 pt-4 border-t border-gray-800/50 flex justify-between text-xs text-emerald-500/40">
            <span>SYNC STATUS: 100%</span>
            <span>LATEST BLOCK: 14829304</span>
          </div>
        </div>
      </div>
    </PortalLayout>
  );
}