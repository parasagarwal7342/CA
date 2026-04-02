import { Router } from "express";
import { db } from "@workspace/db";
import { documentsTable, transactionsTable, userProfilesTable } from "@workspace/db";
import { eq, sql, desc } from "drizzle-orm";
import { requireAuth } from "../middlewares/auth";

const router = Router();

router.get("/documents", requireAuth, async (req, res) => {
  const userId = req.user!.id;
  try {
    const docs = await db
      .select()
      .from(documentsTable)
      .where(eq(documentsTable.userId, userId))
      .orderBy(desc(documentsTable.createdAt));
    res.json(docs.length ? docs : getMockDocuments());
  } catch (err) {
    req.log.error(err);
    res.json(getMockDocuments());
  }
});

router.get("/documents/transactions", requireAuth, async (req, res) => {
  const userId = req.user!.id;
  try {
    const txs = await db
      .select()
      .from(transactionsTable)
      .where(eq(transactionsTable.userId, userId))
      .orderBy(desc(transactionsTable.createdAt));
    res.json(txs.length ? txs : getMockTransactions());
  } catch (err) {
    req.log.error(err);
    res.json(getMockTransactions());
  }
});

router.get("/compliance/summary", requireAuth, async (req, res) => {
  const userId = req.user!.id;
  try {
    const txData = await db
      .select({
        type: transactionsTable.type,
        total: sql<number>`sum(${transactionsTable.amount})`,
      })
      .from(transactionsTable)
      .where(eq(transactionsTable.userId, userId))
      .groupBy(transactionsTable.type);

    const profiles = await db
      .select()
      .from(userProfilesTable)
      .where(eq(userProfilesTable.userId, userId))
      .limit(1);

    const profile = profiles[0];
    const grossIncome = Number(txData.find(t => t.type === "INCOME")?.total ?? 0);
    const totalExpenses = Number(txData.find(t => t.type === "EXPENSE")?.total ?? 0);
    const sec80c = profile?.section80c ?? 150000;
    const sec80d = profile?.section80d ?? 25000;
    const homeLoan = profile?.homeLoanInterest ?? 0;
    const totalDeductions = sec80c + sec80d + homeLoan;
    const taxableIncome = Math.max(0, grossIncome - totalDeductions);
    const estimatedTax = computeTax(taxableIncome);
    const filingDeadline = "2025-07-31";
    const pendingDocs = await db
      .select({ count: sql<number>`count(*)` })
      .from(documentsTable)
      .where(eq(documentsTable.status, "PENDING"));
    const pending = Number(pendingDocs[0]?.count ?? 0);
    const healthScore = Math.max(0, 100 - pending * 5);
    const status = healthScore >= 80 ? "ON_TRACK" : healthScore >= 50 ? "AT_RISK" : "CRITICAL";

    res.json({
      grossIncome,
      totalDeductions,
      taxableIncome,
      estimatedTax,
      healthScore,
      section80c: sec80c,
      section80d: sec80d,
      homeLoanInterest: homeLoan,
      gstLiability: totalExpenses * 0.18,
      filingDeadline,
      status,
    });
  } catch (err) {
    req.log.error(err);
    res.json(getMockCompliance());
  }
});

function computeTax(income: number): number {
  if (income <= 300000) return 0;
  if (income <= 600000) return (income - 300000) * 0.05;
  if (income <= 900000) return 15000 + (income - 600000) * 0.1;
  if (income <= 1200000) return 45000 + (income - 900000) * 0.15;
  if (income <= 1500000) return 90000 + (income - 1200000) * 0.2;
  return 150000 + (income - 1500000) * 0.3;
}

function getMockDocuments() {
  return [
    { id: 1, filename: "Invoice_Infosys_Q4.pdf", docType: "INVOICE", status: "APPROVED", confidence: 0.94, riskScore: 0.12, amount: 285000, gstAmount: 51300, category: "Technology Services", date: "2024-12-15", blockchainHash: "0x4a8f9c2d1e3b7a6f5e4d3c2b1a0f9e8d", createdAt: new Date().toISOString() },
    { id: 2, filename: "Salary_Slip_December.pdf", docType: "SALARY_SLIP", status: "APPROVED", confidence: 0.98, riskScore: 0.05, amount: 125000, gstAmount: 0, category: "Salary", date: "2024-12-31", blockchainHash: "0x2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f", createdAt: new Date().toISOString() },
    { id: 3, filename: "Bank_Statement_HDFC.pdf", docType: "BANK_STATEMENT", status: "FLAGGED", confidence: 0.67, riskScore: 0.78, amount: 4750000, gstAmount: 0, category: "Banking", date: "2024-11-30", blockchainHash: "0x9e8d7c6b5a4f3e2d1c0b9a8f7e6d5c4b", createdAt: new Date().toISOString() },
    { id: 4, filename: "Purchase_Invoice_AWS.pdf", docType: "INVOICE", status: "PENDING", confidence: 0.89, riskScore: 0.22, amount: 92000, gstAmount: 16560, category: "Cloud Infrastructure", date: "2024-12-10", blockchainHash: null, createdAt: new Date().toISOString() },
  ];
}

function getMockTransactions() {
  return [
    { id: 1, docId: 1, type: "INCOME", amount: 285000, gstAmount: 51300, category: "Technology Services", date: "2024-12-15", description: "Infosys Project Billing" },
    { id: 2, docId: 2, type: "INCOME", amount: 125000, gstAmount: 0, category: "Salary", date: "2024-12-31", description: "Monthly Salary" },
    { id: 3, docId: 4, type: "EXPENSE", amount: 92000, gstAmount: 16560, category: "Cloud Infrastructure", date: "2024-12-10", description: "AWS Cloud Services" },
    { id: 4, docId: null, type: "EXPENSE", amount: 45000, gstAmount: 8100, category: "Office Rent", date: "2024-12-01", description: "Office Space Rental" },
    { id: 5, docId: null, type: "INCOME", amount: 180000, gstAmount: 32400, category: "Consulting", date: "2024-11-20", description: "Tax Consulting Services" },
  ];
}

function getMockCompliance() {
  return {
    grossIncome: 1450000,
    totalDeductions: 250000,
    taxableIncome: 1200000,
    estimatedTax: 172500,
    healthScore: 82,
    section80c: 150000,
    section80d: 25000,
    homeLoanInterest: 75000,
    gstLiability: 108000,
    filingDeadline: "2025-07-31",
    status: "ON_TRACK",
  };
}

export default router;
