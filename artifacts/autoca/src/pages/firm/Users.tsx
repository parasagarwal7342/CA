import React from 'react';
import { PortalLayout } from "@/components/layout/PortalLayout";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Search, UserPlus, FileText } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function FirmUsers() {
  const users = [
    { id: 1, name: "Arjun Mehta", role: "Partner CA", email: "arjun@firm.in", clients: 85, status: "Active" },
    { id: 2, name: "Priya Sharma", role: "Senior CA", email: "priya@firm.in", clients: 64, status: "Active" },
    { id: 3, name: "Rahul Desai", role: "Junior CA", email: "rahul@firm.in", clients: 72, status: "Active" },
    { id: 4, name: "Vikram Singh", role: "Auditor", email: "vikram@firm.in", clients: 0, status: "Inactive" },
  ];

  return (
    <PortalLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">User Management</h1>
            <p className="text-muted-foreground mt-1">Manage firm professionals and access controls</p>
          </div>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            <UserPlus className="h-4 w-4 mr-2" />
            Add Professional
          </Button>
        </div>

        <div className="bg-card border border-card-border rounded-xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-card-border flex items-center justify-between">
            <div className="relative w-80">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search professionals..." className="pl-9 bg-background/50" />
            </div>
          </div>
          
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Managed Clients</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.id} className="hover:bg-muted/50">
                  <TableCell className="font-medium text-card-foreground">{user.name}</TableCell>
                  <TableCell>{user.role}</TableCell>
                  <TableCell className="text-muted-foreground">{user.email}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1.5">
                      <FileText className="h-3.5 w-3.5 text-muted-foreground" />
                      {user.clients}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className={user.status === 'Active' ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20' : 'bg-red-500/10 text-red-600 border-red-500/20'}>
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="sm" className="text-primary">Edit</Button>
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