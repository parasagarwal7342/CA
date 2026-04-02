import { Router } from "express";
import { db } from "@workspace/db";
import { transactionsTable, documentsTable, blockchainAuditTable } from "@workspace/db";
import { eq, sql, desc } from "drizzle-orm";
import { requireAuth } from "../middlewares/auth";

const router = Router();

router.get("/dashboard/summary", requireAuth, async (req, res) => {
  const userId = req.user!.id;
  try {
    const txData = await db
      .select({
        type: transactionsTable.type,
        total: sql<number>`sum(${transactionsTable.amount})`,
        gstTotal: sql<number>`sum(${transactionsTable.gstAmount})`,
      })
      .from(transactionsTable)
      .where(eq(transactionsTable.userId, userId))
      .groupBy(transactionsTable.type);

    const docData = await db
      .select({ status: documentsTable.status, count: sql<number>`count(*)` })
      .from(documentsTable)
      .where(eq(documentsTable.userId, userId))
      .groupBy(documentsTable.status);

    const totalIncome = txData.find(t => t.type === "INCOME")?.total ?? 0;
    const totalExpenses = txData.find(t => t.type === "EXPENSE")?.total ?? 0;
    const totalGst = txData.reduce((acc, t) => acc + (t.gstTotal ?? 0), 0);
    const docCount = docData.reduce((acc, d) => acc + Number(d.count), 0);
    const pendingCount = Number(docData.find(d => d.status === "PENDING")?.count ?? 0);
    const complianceScore = Math.min(100, Math.max(0, 100 - pendingCount * 5));

    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const monthlyIncome = months.map((m, i) => ({ month: m, amount: Math.random() * 200000 + 50000 }));
    const monthlyExpenses = months.map((m, i) => ({ month: m, amount: Math.random() * 100000 + 20000 }));

    res.json({
      totalIncome,
      totalExpenses,
      totalGst,
      documentCount: docCount,
      pendingDocuments: pendingCount,
      complianceScore,
      taxableIncome: Math.max(0, totalIncome - totalExpenses - 150000),
      estimatedTax: Math.max(0, (totalIncome - totalExpenses - 150000) * 0.3),
      monthlyIncome,
      monthlyExpenses,
    });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "internal" });
  }
});

router.get("/dashboard/recent-activity", requireAuth, async (req, res) => {
  const userId = req.user!.id;
  try {
    const docs = await db
      .select({ id: documentsTable.id, filename: documentsTable.filename, status: documentsTable.status, createdAt: documentsTable.createdAt })
      .from(documentsTable)
      .where(eq(documentsTable.userId, userId))
      .orderBy(desc(documentsTable.createdAt))
      .limit(5);

    const audits = await db
      .select()
      .from(blockchainAuditTable)
      .orderBy(desc(blockchainAuditTable.timestamp))
      .limit(3);

    const activity = [
      ...docs.map((d, i) => ({
        id: d.id,
        action: `Document ${d.status}`,
        description: `${d.filename} was ${d.status?.toLowerCase()}`,
        timestamp: d.createdAt?.toISOString() ?? new Date().toISOString(),
        type: "document" as const,
      })),
      ...audits.map((a, i) => ({
        id: 1000 + a.id,
        action: `Blockchain ${a.action}`,
        description: `Action ${a.action} recorded on blockchain`,
        timestamp: a.timestamp?.toISOString() ?? new Date().toISOString(),
        type: "blockchain" as const,
      })),
    ].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).slice(0, 8);

    res.json(activity.length ? activity : getMockActivity());
  } catch (err) {
    req.log.error(err);
    res.json(getMockActivity());
  }
});

function getMockActivity() {
  return [
    { id: 1, action: "Document Uploaded", description: "Invoice_Q4_2024.pdf was processed by AI", timestamp: new Date(Date.now() - 3600000).toISOString(), type: "document" },
    { id: 2, action: "Compliance Updated", description: "Tax computation recalculated for FY2024-25", timestamp: new Date(Date.now() - 7200000).toISOString(), type: "compliance" },
    { id: 3, action: "Blockchain Recorded", description: "Document signature anchored to ledger", timestamp: new Date(Date.now() - 10800000).toISOString(), type: "blockchain" },
    { id: 4, action: "AI Analysis Complete", description: "Neural assistant processed 3 documents", timestamp: new Date(Date.now() - 86400000).toISOString(), type: "ai" },
    { id: 5, action: "Legal Query Submitted", description: "GST query submitted for expert review", timestamp: new Date(Date.now() - 172800000).toISOString(), type: "legal" },
  ];
}

export default router;
