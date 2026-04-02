import React from 'react';
import { PortalLayout } from "@/components/layout/PortalLayout";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Search, UserPlus, FileText } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function Clients() {
  const clients = [
    { id: 1, name: "TechCorp Ltd", email: "finance@techcorp.in", docs: 145, score: 92, status: "Active", lastActivity: "2 hours ago" },
    { id: 2, name: "Acme Industries", email: "accounts@acme.in", docs: 89, score: 76, status: "Attention", lastActivity: "1 day ago" },
    { id: 3, name: "Wayne Enterprises", email: "bruce@wayne.in", docs: 312, score: 98, status: "Active", lastActivity: "3 mins ago" },
    { id: 4, name: "Stark Logistics", email: "tony@stark.in", docs: 54, score: 85, status: "Active", lastActivity: "5 hours ago" },
  ];

  return (
    <PortalLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Client Vault</h1>
            <p className="text-muted-foreground mt-1">Manage your portfolio of sovereign entities</p>
          </div>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            <UserPlus className="h-4 w-4 mr-2" />
            Onboard Client
          </Button>
        </div>

        <div className="bg-card border border-card-border rounded-xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-card-border flex items-center justify-between">
            <div className="relative w-80">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search entities by name or PAN..." className="pl-9 bg-background/50" />
            </div>
          </div>
          
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead>Entity Name</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Documents</TableHead>
                <TableHead>Compliance Score</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Last Activity</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {clients.map((client) => (
                <TableRow key={client.id} className="hover:bg-muted/50 cursor-pointer transition-colors">
                  <TableCell className="font-medium text-card-foreground">{client.name}</TableCell>
                  <TableCell className="text-muted-foreground">{client.email}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5">
                      <FileText className="h-3.5 w-3.5 text-muted-foreground" />
                      {client.docs}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="w-full bg-secondary/20 rounded-full h-1.5 max-w-[60px]">
                        <div className="bg-primary h-1.5 rounded-full" style={{ width: `${client.score}%` }} />
                      </div>
                      <span className="text-sm font-medium">{client.score}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={client.status === 'Active' ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' : 'bg-red-500/10 text-red-600 border-red-500/20'}>
                      {client.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right text-muted-foreground text-sm">
                    {client.lastActivity}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </PortalLayout>
  );
}