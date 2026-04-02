import { pgTable, serial, text, integer, real, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const roleEnum = pgEnum("role", ["consumer", "ca", "firm", "owner"]);

export const tenantsTable = pgTable("tenants", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  subdomain: text("subdomain").notNull().unique(),
  brandingColor: text("branding_color").default("#C9A227"),
  createdAt: timestamp("created_at").defaultNow(),
});

export const usersTable = pgTable("users", {
  id: serial("id").primaryKey(),
  tenantId: integer("tenant_id").references(() => tenantsTable.id),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  name: text("name").notNull(),
  role: roleEnum("role").notNull().default("consumer"),
  biometricHash: text("biometric_hash"),
  quantumKeyId: text("quantum_key_id"),
  documentCount: integer("document_count").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const userProfilesTable = pgTable("user_profiles", {
  id: serial("id").primaryKey(),
  userId: integer("user_id").notNull().references(() => usersTable.id),
  section80c: real("section_80c").default(0),
  section80d: real("section_80d").default(0),
  homeLoanInterest: real("home_loan_interest").default(0),
  panNumber: text("pan_number"),
  gstin: text("gstin"),
});

export const insertUserSchema = createInsertSchema(usersTable).omit({ id: true, createdAt: true });
export const insertTenantSchema = createInsertSchema(tenantsTable).omit({ id: true, createdAt: true });
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof usersTable.$inferSelect;
export type Tenant = typeof tenantsTable.$inferSelect;
export type UserProfile = typeof userProfilesTable.$inferSelect;
