import React from 'react';
import { PortalLayout } from "@/components/layout/PortalLayout";
import { mockDocuments } from "@/lib/mockData";
import { useGetDocuments } from "@workspace/api-client-react";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { UploadCloud, File, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function ConsumerDocuments() {
  const { data: documentsData, isLoading } = useGetDocuments();
  const documents = documentsData || mockDocuments;

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'APPROVED': return 'bg-primary/20 text-primary border-primary/30';
      case 'REJECTED': return 'bg-destructive/20 text-destructive border-destructive/30';
      case 'FLAGGED': return 'bg-amber-500/20 text-amber-600 border-amber-500/30';
      default: return 'bg-blue-500/20 text-blue-600 border-blue-500/30';
    }
  };

  const formatCurrency = (value?: number) => {
    if (!value) return '-';
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <PortalLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Document Vault</h1>
            <p className="text-muted-foreground mt-1">Secure sovereign storage and AI extraction</p>
          </div>
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            <UploadCloud className="h-4 w-4 mr-2" />
            Upload Document
          </Button>
        </div>

        <div className="bg-card border border-card-border rounded-xl shadow-sm overflow-hidden">
          <div className="p-4 border-b border-card-border flex items-center justify-between">
            <div className="relative w-64">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search documents..." className="pl-9 bg-background/50" />
            </div>
          </div>
          
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead>Filename</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>AI Confidence</TableHead>
                <TableHead className="text-right">Extracted Value</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {documents.map((doc) => (
                <TableRow key={doc.id}>
                  <TableCell className="font-medium flex items-center gap-2">
                    <File className="h-4 w-4 text-muted-foreground" />
                    {doc.filename}
                  </TableCell>
                  <TableCell>{doc.docType?.replace('_', ' ') || 'UNKNOWN'}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className={getStatusColor(doc.status)}>
                      {doc.status}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    {doc.confidence ? (doc.confidence * 100).toFixed(0) + '%' : '-'}
                  </TableCell>
                  <TableCell className="text-right font-mono">
                    {formatCurrency(doc.amount)}
                  </TableCell>
                </TableRow>
              ))}
              {documents.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                    No documents found in the vault.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>
    </PortalLayout>
  );
}
