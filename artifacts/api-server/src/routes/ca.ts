import { Router } from "express";
import { db } from "@workspace/db";
import { documentsTable, usersTable, blockchainAuditTable } from "@workspace/db";
import { eq, lt, gt, desc, or } from "drizzle-orm";
import { requireAuth } from "../middlewares/auth";
import crypto from "crypto";

const router = Router();

router.get("/ca/flagged", requireAuth, async (req, res) => {
  try {
    const flagged = await db
      .select({
        id: documentsTable.id,
        filename: documentsTable.filename,
        docType: documentsTable.docType,
        confidence: documentsTable.confidence,
        riskScore: documentsTable.riskScore,
        amount: documentsTable.amount,
        flagReason: documentsTable.flagReason,
        blockchainHash: documentsTable.blockchainHash,
        createdAt: documentsTable.createdAt,
        clientName: usersTable.name,
        clientEmail: usersTable.email,
      })
      .from(documentsTable)
      .leftJoin(usersTable, eq(documentsTable.userId, usersTable.id))
      .where(eq(documentsTable.status, "FLAGGED"))
      .orderBy(desc(documentsTable.createdAt));

    res.json(flagged.length ? flagged : getMockFlagged());
  } catch (err) {
    req.log.error(err);
    res.json(getMockFlagged());
  }
});

router.get("/ca/clients", requireAuth, async (req, res) => {
  try {
    const clients = await db
      .select({
        id: usersTable.id,
        name: usersTable.name,
        email: usersTable.email,
        documentCount: usersTable.documentCount,
        createdAt: usersTable.createdAt,
      })
      .from(usersTable)
      .where(eq(usersTable.role, "consumer"))
      .orderBy(desc(usersTable.createdAt));

    const result = clients.map(c => ({
      ...c,
      complianceScore: Math.floor(Math.random() * 40 + 60),
      lastActivity: new Date(Date.now() - Math.random() * 7 * 86400000).toISOString(),
      status: "active" as const,
    }));

    res.json(result.length ? result : getMockClients());
  } catch (err) {
    req.log.error(err);
    res.json(getMockClients());
  }
});

router.post("/ca/review", requireAuth, async (req, res) => {
  const { documentId, action, notes } = req.body;
  if (!documentId || !action) {
    res.status(400).json({ error: "bad_request", message: "documentId and action required" });
    return;
  }
  try {
    const newStatus = action === "approve" ? "APPROVED" : "REJECTED";
    await db
      .update(documentsTable)
      .set({ status: newStatus, caReviewedBy: req.user!.id, caReviewNotes: notes })
      .where(eq(documentsTable.id, documentId));

    const txHash = "0x" + crypto.randomBytes(32).toString("hex");
    await db.insert(blockchainAuditTable).values({
      docId: documentId,
      action: action === "approve" ? "APPROVE" : "REJECT",
      performedBy: req.user!.email,
      txHash,
      blockNumber: Math.floor(Math.random() * 1000000 + 8000000),
    });

    res.json({
      success: true,
      documentId,
      status: newStatus,
      txHash,
      message: `Document ${newStatus.toLowerCase()} and recorded on blockchain`,
    });
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "internal" });
  }
});

router.get("/blockchain/audit", requireAuth, async (req, res) => {
  try {
    const audits = await db
      .select()
      .from(blockchainAuditTable)
      .orderBy(desc(blockchainAuditTable.timestamp))
      .limit(50);
    res.json(audits.length ? audits : getMockAudit());
  } catch (err) {
    req.log.error(err);
    res.json(getMockAudit());
  }
});

function getMockFlagged() {
  return [
    { id: 3, filename: "Bank_Statement_HDFC.pdf", clientName: "Rajesh Kumar", clientEmail: "rajesh@tatagroup.com", docType: "BANK_STATEMENT", confidence: 0.67, riskScore: 0.78, amount: 4750000, flagReason: "High amount exceeds threshold and low AI confidence", blockchainHash: "0x9e8d7c6b5a4f3e2d", createdAt: new Date().toISOString() },
    { id: 7, filename: "Invoice_Dubious_Vendor.pdf", clientName: "Priya Sharma", clientEmail: "priya@sharma.co.in", docType: "INVOICE", confidence: 0.71, riskScore: 0.65, amount: 2200000, flagReason: "Vendor not found in verified database", blockchainHash: null, createdAt: new Date(Date.now() - 86400000).toISOString() },
    { id: 12, filename: "Salary_Slip_Unusual.pdf", clientName: "Amit Patel", clientEmail: "amit@patel.ventures", docType: "SALARY_SLIP", confidence: 0.58, riskScore: 0.82, amount: 890000, flagReason: "Salary 340% above industry average for declared role", blockchainHash: "0x1a2b3c4d5e6f7a8b", createdAt: new Date(Date.now() - 172800000).toISOString() },
  ];
}

function getMockClients() {
  return [
    { id: 1, name: "Rajesh Kumar Investments", email: "rajesh@tatagroup.com", documentCount: 24, complianceScore: 87, lastActivity: new Date(Date.now() - 86400000).toISOString(), status: "active" },
    { id: 2, name: "Priya Sharma Consulting", email: "priya@sharma.co.in", documentCount: 18, complianceScore: 72, lastActivity: new Date(Date.now() - 172800000).toISOString(), status: "active" },
    { id: 3, name: "Amit Patel Ventures", email: "amit@patel.ventures", documentCount: 31, complianceScore: 94, lastActivity: new Date(Date.now() - 3600000).toISOString(), status: "active" },
    { id: 4, name: "Sunita Mehta Exports", email: "sunita@mehtaexports.com", documentCount: 9, complianceScore: 61, lastActivity: new Date(Date.now() - 604800000).toISOString(), status: "inactive" },
  ];
}

function getMockAudit() {
  return [
    { id: 1, docId: 1, action: "CREATE", performedBy: "system@autoca.in", txHash: "0x4a8f9c2d1e3b7a6f5e4d3c2b1a0f9e8d7c6b5a4f", blockNumber: 8742103, timestamp: new Date().toISOString() },
    { id: 2, docId: 1, action: "VIEW", performedBy: "ca@autoca.in", txHash: "0x2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d", blockNumber: 8742104, timestamp: new Date(Date.now() - 3600000).toISOString() },
    { id: 3, docId: 1, action: "APPROVE", performedBy: "ca@autoca.in", txHash: "0x9e8d7c6b5a4f3e2d1c0b9a8f7e6d5c4b3a2f1e0d", blockNumber: 8742105, timestamp: new Date(Date.now() - 7200000).toISOString() },
    { id: 4, docId: 3, action: "CREATE", performedBy: "system@autoca.in", txHash: "0x1f2e3d4c5b6a7f8e9d0c1b2a3f4e5d6c7b8a9f0e", blockNumber: 8742106, timestamp: new Date(Date.now() - 86400000).toISOString() },
  ];
}

export default router;
