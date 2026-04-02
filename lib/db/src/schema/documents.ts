import { pgTable, serial, text, integer, real, timestamp, pgEnum, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";
import { usersTable } from "./users";

export const docStatusEnum = pgEnum("doc_status", ["PENDING", "APPROVED", "REJECTED", "FLAGGED"]);
export const docTypeEnum = pgEnum("doc_type", ["INVOICE", "SALARY_SLIP", "BANK_STATEMENT", "OTHER"]);
export const transactionTypeEnum = pgEnum("transaction_type", ["INCOME", "EXPENSE"]);

export const documentsTable = pgTable("documents", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => usersTable.id),
  filename: text("filename").notNull(),
  docType: docTypeEnum("doc_type").default("OTHER"),
  status: docStatusEnum("status").notNull().default("PENDING"),
  confidence: real("confidence").default(0),
  riskScore: real("risk_score").default(0),
  amount: real("amount").default(0),
  gstAmount: real("gst_amount").default(0),
  category: text("category"),
  date: text("date"),
  blockchainHash: text("blockchain_hash"),
  metadata: jsonb("metadata"),
  flagReason: text("flag_reason"),
  caReviewedBy: integer("ca_reviewed_by").references(() => usersTable.id),
  caReviewNotes: text("ca_review_notes"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const transactionsTable = pgTable("transactions", {
  id: serial("id").primaryKey(),
  docId: integer("doc_id").references(() => documentsTable.id),
  userId: integer("user_id").notNull().references(() => usersTable.id),
  type: transactionTypeEnum("type").notNull(),
  amount: real("amount").notNull(),
  gstAmount: real("gst_amount").default(0),
  category: text("category"),
  date: text("date"),
  description: text("description"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const insertDocumentSchema = createInsertSchema(documentsTable).omit({ id: true, createdAt: true });
export const insertTransactionSchema = createInsertSchema(transactionsTable).omit({ id: true, createdAt: true });
export type InsertDocument = z.infer<typeof insertDocumentSchema>;
export type Document = typeof documentsTable.$inferSelect;
export type Transaction = typeof transactionsTable.$inferSelect;
