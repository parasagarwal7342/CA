import { db, usersTable, tenantsTable, userProfilesTable, lexpulseUpdatesTable, stockMarketTable } from "@workspace/db";
import bcrypt from "bcryptjs";

async function seed() {
  console.log("Seeding database...");

  await db.insert(tenantsTable).values([
    { name: "AutoCA Sovereign Platform", subdomain: "autoca", brandingColor: "#C9A227" },
    { name: "Mehta & Associates", subdomain: "mehta-ca", brandingColor: "#4B0082" },
    { name: "Sharma Financial Services", subdomain: "sharma-fs", brandingColor: "#0A0F2C" },
  ]).onConflictDoNothing();

  const passwords = await Promise.all([
    bcrypt.hash("consumer123", 10),
    bcrypt.hash("ca123", 10),
    bcrypt.hash("firm123", 10),
    bcrypt.hash("owner123", 10),
    bcrypt.hash("demo123", 10),
  ]);

  const users = await db.insert(usersTable).values([
    { tenantId: 1, email: "consumer@autoca.in", password: passwords[0], name: "Rajesh Kumar Enterprises", role: "consumer", biometricHash: "BH-4A8F9C2D1E3B7A6F", quantumKeyId: "QK-2025-0001-X7R4", documentCount: 24 },
    { tenantId: 1, email: "ca@autoca.in", password: passwords[1], name: "CA Vikram Malhotra", role: "ca", biometricHash: "BH-2C3D4E5F6A7B8C9D", quantumKeyId: "QK-2025-0002-M9P1", documentCount: 0 },
    { tenantId: 1, email: "firm@autoca.in", password: passwords[2], name: "Mehta & Associates Firm", role: "firm", biometricHash: "BH-9E8D7C6B5A4F3E2D", quantumKeyId: "QK-2025-0003-K2L7", documentCount: 0 },
    { tenantId: 1, email: "owner@autoca.in", password: passwords[3], name: "AutoCA Platform Owner", role: "owner", biometricHash: "BH-1F2E3D4C5B6A7F8E", quantumKeyId: "QK-2025-0004-Z5W9", documentCount: 0 },
    { tenantId: 1, email: "priya@sharma.co.in", password: passwords[4], name: "Priya Sharma Consulting", role: "consumer", biometricHash: "BH-5C6D7E8F9A0B1C2D", quantumKeyId: "QK-2025-0005-H3J8", documentCount: 18 },
  ]).onConflictDoNothing().returning();

  console.log(`Seeded ${users.length} users`);

  for (const user of users) {
    if (user.role === "consumer") {
      await db.insert(userProfilesTable).values({
        userId: user.id,
        section80c: 150000,
        section80d: 25000,
        homeLoanInterest: 0,
        panNumber: "AAABC1234D",
        gstin: null,
      }).onConflictDoNothing();
    }
  }

  await db.insert(lexpulseUpdatesTable).values([
    { source: "CBDT", title: "New Income Tax Slabs Under New Tax Regime for FY 2025-26", summary: "The CBDT has notified revised income tax slabs under the new tax regime effective April 1, 2025.", impactScore: "CRITICAL", affectedCategories: ["Individual", "HUF", "Senior Citizen"] },
    { source: "GSTN", title: "GST Council Reduces TCS Rate for E-Commerce Operators to 0.25%", summary: "The GST Council approved reduction of TCS rate for e-commerce operators from 1% to 0.25%.", impactScore: "HIGH", affectedCategories: ["E-Commerce", "GST"] },
    { source: "MCA", title: "Companies Amendment Rules 2024 Notified", summary: "MCA has amended the Companies (Accounts) Rules for additional disclosures.", impactScore: "HIGH", affectedCategories: ["Corporate", "Compliance"] },
    { source: "SEBI", title: "SEBI Introduces T+0 Settlement for Select Stocks", summary: "SEBI extended T+0 settlement cycle to 500 more stocks.", impactScore: "MEDIUM", affectedCategories: ["Capital Markets", "Investment"] },
    { source: "RBI", title: "RBI Revises KYC Norms for Digital Lending Platforms", summary: "RBI issued revised KYC guidelines for digital lending platforms.", impactScore: "MEDIUM", affectedCategories: ["Banking", "Digital Lending"] },
  ]).onConflictDoNothing();

  await db.insert(stockMarketTable).values([
    { symbol: "RELIANCE", name: "Reliance Industries Ltd", price: "2847.50", change: "+34.25", changePercent: "+1.22", volume: "8.2M", marketCap: "19.3T", high52w: "3217.00", low52w: "2220.30", sector: "Energy" },
    { symbol: "TCS", name: "Tata Consultancy Services", price: "4125.80", change: "-18.60", changePercent: "-0.45", volume: "3.1M", marketCap: "15.0T", high52w: "4589.00", low52w: "3580.00", sector: "Technology" },
    { symbol: "HDFCBANK", name: "HDFC Bank Ltd", price: "1789.25", change: "+22.40", changePercent: "+1.27", volume: "12.5M", marketCap: "13.5T", high52w: "1880.00", low52w: "1363.55", sector: "Banking" },
    { symbol: "INFY", name: "Infosys Ltd", price: "1892.45", change: "-8.30", changePercent: "-0.44", volume: "5.7M", marketCap: "7.9T", high52w: "2060.00", low52w: "1358.35", sector: "Technology" },
  ]).onConflictDoNothing();

  console.log("Seed complete!");
  process.exit(0);
}

seed().catch(err => {
  console.error(err);
  process.exit(1);
});
