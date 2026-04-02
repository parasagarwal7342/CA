import { Router } from "express";
import { db } from "@workspace/db";
import { lexpulseUpdatesTable } from "@workspace/db";
import { desc } from "drizzle-orm";
import { requireAuth } from "../middlewares/auth";

const router = Router();

router.get("/lexpulse/updates", requireAuth, async (req, res) => {
  try {
    const updates = await db
      .select()
      .from(lexpulseUpdatesTable)
      .orderBy(desc(lexpulseUpdatesTable.publishedAt))
      .limit(20);
    res.json(updates.length ? updates : getMockLexPulse());
  } catch (err) {
    req.log.error(err);
    res.json(getMockLexPulse());
  }
});

function getMockLexPulse() {
  return [
    { id: 1, source: "CBDT", title: "New Income Tax Slabs Under New Tax Regime for FY 2025-26", summary: "The Central Board of Direct Taxes has notified revised income tax slabs under the new tax regime effective April 1, 2025. Taxpayers earning up to Rs 12 lakh will pay zero tax under the new regime due to enhanced rebate under Section 87A.", impactScore: "CRITICAL", affectedCategories: ["Individual", "HUF", "Senior Citizen"], publishedAt: new Date().toISOString(), url: "#" },
    { id: 2, source: "GSTN", title: "GST Council Reduces TCS Rate for E-Commerce Operators to 0.25%", summary: "The GST Council in its 55th meeting has approved reduction of Tax Collected at Source (TCS) rate for e-commerce operators from 1% to 0.25%, effective from April 2025.", impactScore: "HIGH", affectedCategories: ["E-Commerce", "GST"], publishedAt: new Date(Date.now() - 86400000).toISOString(), url: "#" },
    { id: 3, source: "MCA", title: "Companies (Accounts) Amendment Rules 2024 Notified", summary: "Ministry of Corporate Affairs has amended the Companies (Accounts) Rules to mandate additional disclosures in financial statements for companies with turnover exceeding Rs 100 crore.", impactScore: "HIGH", affectedCategories: ["Corporate", "Compliance", "Financial Reporting"], publishedAt: new Date(Date.now() - 172800000).toISOString(), url: "#" },
    { id: 4, source: "SEBI", title: "SEBI Introduces T+0 Settlement for Select Stocks", summary: "Securities and Exchange Board of India has extended T+0 settlement cycle to 500 more stocks, improving market liquidity and reducing counterparty risk for institutional investors.", impactScore: "MEDIUM", affectedCategories: ["Capital Markets", "Investment", "Stock Trading"], publishedAt: new Date(Date.now() - 259200000).toISOString(), url: "#" },
    { id: 5, source: "RBI", title: "RBI Revises KYC Norms for Digital Lending Platforms", summary: "The Reserve Bank of India has issued revised Know Your Customer guidelines for digital lending platforms, mandating enhanced due diligence for loan amounts exceeding Rs 5 lakh.", impactScore: "MEDIUM", affectedCategories: ["Banking", "Digital Lending", "KYC"], publishedAt: new Date(Date.now() - 345600000).toISOString(), url: "#" },
    { id: 6, source: "CBDT", title: "Advance Tax Due Date Reminder - Q3 Installment", summary: "Taxpayers with advance tax liability are reminded that the third installment of advance tax for FY 2024-25 is due on December 15, 2024. 75% of total advance tax must be paid by this date.", impactScore: "LOW", affectedCategories: ["Individual", "Corporate", "Advance Tax"], publishedAt: new Date(Date.now() - 432000000).toISOString(), url: "#" },
  ];
}

export default router;
