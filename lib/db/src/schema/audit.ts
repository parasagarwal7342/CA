import { pgTable, serial, text, integer, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { usersTable } from "./users";

export const auditActionEnum = pgEnum("audit_action", ["CREATE", "VIEW", "SIGN", "APPROVE", "REJECT"]);
export const impactScoreEnum = pgEnum("impact_score", ["CRITICAL", "HIGH", "MEDIUM", "LOW"]);
export const legalStatusEnum = pgEnum("legal_status", ["OPEN", "IN_REVIEW", "RESOLVED"]);
export const legalCategoryEnum = pgEnum("legal_category", ["TAX", "CORPORATE", "GST", "COMPLIANCE", "PROPERTY", "LABOUR"]);

export const blockchainAuditTable = pgTable("blockchain_audit", {
  id: serial("id").primaryKey(),
  docId: integer("doc_id"),
  action: auditActionEnum("action").notNull(),
  performedBy: text("performed_by").notNull(),
  txHash: text("tx_hash").notNull(),
  blockNumber: integer("block_number"),
  timestamp: timestamp("timestamp").defaultNow(),
});

export const lexpulseUpdatesTable = pgTable("lexpulse_updates", {
  id: serial("id").primaryKey(),
  source: text("source").notNull(),
  title: text("title").notNull(),
  summary: text("summary"),
  impactScore: impactScoreEnum("impact_score").notNull().default("MEDIUM"),
  affectedCategories: text("affected_categories").array(),
  publishedAt: timestamp("published_at").defaultNow(),
  url: text("url"),
});

export const legalQueriesTable = pgTable("legal_queries", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => usersTable.id),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: legalCategoryEnum("category").notNull(),
  status: legalStatusEnum("status").notNull().default("OPEN"),
  expertResponse: text("expert_response"),
  expertName: text("expert_name"),
  createdAt: timestamp("created_at").defaultNow(),
  resolvedAt: timestamp("resolved_at"),
});

export const stockMarketTable = pgTable("stock_market", {
  id: serial("id").primaryKey(),
  symbol: text("symbol").notNull().unique(),
  name: text("name").notNull(),
  price: text("price").notNull(),
  change: text("change").notNull(),
  changePercent: text("change_percent").notNull(),
  volume: text("volume"),
  marketCap: text("market_cap"),
  high52w: text("high_52w"),
  low52w: text("low_52w"),
  sector: text("sector"),
});

export type BlockchainAudit = typeof blockchainAuditTable.$inferSelect;
export type LexPulseUpdate = typeof lexpulseUpdatesTable.$inferSelect;
export type LegalQuery = typeof legalQueriesTable.$inferSelect;
export type StockMarket = typeof stockMarketTable.$inferSelect;
