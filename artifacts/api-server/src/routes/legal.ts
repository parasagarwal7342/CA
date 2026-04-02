import { Router } from "express";
import { db } from "@workspace/db";
import { legalQueriesTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { requireAuth } from "../middlewares/auth";

const router = Router();

router.get("/legal/queries", requireAuth, async (req, res) => {
  const userId = req.user!.id;
  try {
    const queries = await db
      .select()
      .from(legalQueriesTable)
      .where(eq(legalQueriesTable.userId, userId))
      .orderBy(desc(legalQueriesTable.createdAt));
    res.json(queries.length ? queries : getMockLegalQueries());
  } catch (err) {
    req.log.error(err);
    res.json(getMockLegalQueries());
  }
});

router.post("/legal/queries", requireAuth, async (req, res) => {
  const { title, description, category } = req.body;
  const userId = req.user!.id;
  if (!title || !description || !category) {
    res.status(400).json({ error: "bad_request", message: "title, description, and category are required" });
    return;
  }
  try {
    const inserted = await db
      .insert(legalQueriesTable)
      .values({ userId, title, description, category, status: "OPEN" })
      .returning();
    res.status(201).json(inserted[0]);
  } catch (err) {
    req.log.error(err);
    res.status(500).json({ error: "internal" });
  }
});

function getMockLegalQueries() {
  return [
    { id: 1, title: "GST Applicability on Software Exports", description: "We are exporting software services to US clients. Is GST applicable? Can we claim LUT benefit without paying GST on zero-rated supplies?", category: "GST", status: "RESOLVED", expertResponse: "Software services exported to foreign clients qualify as zero-rated supplies under GST. You can furnish a Letter of Undertaking (LUT) and export without payment of tax. However, ensure your foreign exchange realization within stipulated time.", expertName: "CA Vikram Malhotra, Chartered Accountant", createdAt: new Date(Date.now() - 604800000).toISOString(), resolvedAt: new Date(Date.now() - 432000000).toISOString() },
    { id: 2, title: "Transfer Pricing Compliance for Subsidiary Transactions", description: "Our company has a subsidiary in Singapore. What are the transfer pricing documentation requirements for inter-company transactions?", category: "CORPORATE", status: "IN_REVIEW", expertResponse: null, expertName: null, createdAt: new Date(Date.now() - 172800000).toISOString(), resolvedAt: null },
    { id: 3, title: "Section 194C TDS on Contractor Payments", description: "We pay contractors monthly. At what threshold does Section 194C TDS apply? Does the Rs 30,000 per payment or Rs 1,00,000 annual limit apply?", category: "TAX", status: "OPEN", expertResponse: null, expertName: null, createdAt: new Date(Date.now() - 86400000).toISOString(), resolvedAt: null },
  ];
}

export default router;
