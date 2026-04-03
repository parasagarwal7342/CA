export * from "./generated/api";
// export * from "./generated/types"; // Collides with Zod schemas

import type * as ApiTypes from "./generated/types";
export type { ApiTypes };

// Export common types that don't collide or are needed
export type { 
  User, 
  UserProfile, 
  UserRole,
  Document,
  DocumentDocType,
  DocumentStatus,
  Transaction,
  TransactionType,
  AuditEntry,
  AuditEntryAction
} from "./generated/types";
