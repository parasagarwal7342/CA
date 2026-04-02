export const mockDashboardSummary = {
  totalIncome: 14500000,
  totalExpenses: 8200000,
  totalGst: 1250000,
  documentCount: 142,
  pendingDocuments: 12,
  complianceScore: 94,
  taxableIncome: 6300000,
  estimatedTax: 1890000,
  monthlyIncome: [
    { month: 'Jan', amount: 1200000 },
    { month: 'Feb', amount: 1150000 },
    { month: 'Mar', amount: 1400000 },
    { month: 'Apr', amount: 1100000 },
    { month: 'May', amount: 1350000 },
    { month: 'Jun', amount: 1500000 },
  ],
  monthlyExpenses: [
    { month: 'Jan', amount: 600000 },
    { month: 'Feb', amount: 650000 },
    { month: 'Mar', amount: 800000 },
    { month: 'Apr', amount: 550000 },
    { month: 'May', amount: 700000 },
    { month: 'Jun', amount: 750000 },
  ]
};

export const mockDocuments = [
  { id: 1, filename: 'Q4_Invoice_TechCorp.pdf', docType: 'INVOICE', status: 'APPROVED', confidence: 0.98, amount: 450000, createdAt: '2023-10-15T10:30:00Z' },
  { id: 2, filename: 'Bank_Statement_HDFC_Oct.pdf', docType: 'BANK_STATEMENT', status: 'PENDING', confidence: 0.85, createdAt: '2023-10-14T14:20:00Z' },
  { id: 3, filename: 'Vendor_Receipt_Suspicious.pdf', docType: 'INVOICE', status: 'FLAGGED', confidence: 0.45, riskScore: 0.82, amount: 1250000, createdAt: '2023-10-13T09:15:00Z' },
  { id: 4, filename: 'Salary_Slips_Sep.pdf', docType: 'SALARY_SLIP', status: 'APPROVED', confidence: 0.99, createdAt: '2023-10-10T11:45:00Z' },
];

export const mockRecentActivity = [
  { id: 1, action: 'Document Uploaded', description: 'Bank_Statement_HDFC_Oct.pdf was uploaded', timestamp: '2 hours ago', type: 'document' },
  { id: 2, action: 'AI Extraction Complete', description: 'Extracted 45 transactions from HDFC Statement', timestamp: '3 hours ago', type: 'ai' },
  { id: 3, action: 'Tax Computed', estimatedTax: 1890000, description: 'Q2 Advance Tax computation finalized', timestamp: '1 day ago', type: 'compliance' },
];
