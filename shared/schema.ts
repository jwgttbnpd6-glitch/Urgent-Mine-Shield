import { pgTable, text, serial, integer, boolean, timestamp, numeric, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
import { relations } from "drizzle-orm";
import { users } from "./models/auth";

export * from "./models/auth";

// Wallets table - linked to Auth users
export const wallets = pgTable("wallets", {
  id: serial("id").primaryKey(),
  userId: varchar("user_id").references(() => users.id).notNull(), // Links to auth.users.id
  address: text("address").notNull().unique(),
  balance: numeric("balance", { precision: 20, scale: 8 }).default("0").notNull(),
  hashrate: integer("hashrate").default(0),
  createdAt: timestamp("created_at").defaultNow(),
});

export const transactions = pgTable("transactions", {
  id: serial("id").primaryKey(),
  walletId: integer("wallet_id").references(() => wallets.id).notNull(),
  type: text("type").notNull(),
  amount: numeric("amount", { precision: 20, scale: 8 }).notNull(),
  recipientAddress: text("recipient_address"),
  timestamp: timestamp("timestamp").defaultNow(),
});

// Relations
export const userRelations = relations(users, ({ one }) => ({
  wallet: one(wallets, {
    fields: [users.id],
    references: [wallets.userId],
  }),
}));

export const walletRelations = relations(wallets, ({ one, many }) => ({
  user: one(users, {
    fields: [wallets.userId],
    references: [users.id],
  }),
  transactions: many(transactions),
}));

export const transactionRelations = relations(transactions, ({ one }) => ({
  wallet: one(wallets, {
    fields: [transactions.walletId],
    references: [wallets.id],
  }),
}));

// Schemas
export const insertWalletSchema = createInsertSchema(wallets).omit({ id: true, userId: true, createdAt: true, balance: true, hashrate: true });
export const insertTransactionSchema = createInsertSchema(transactions).omit({ id: true, timestamp: true });

// Types
export type Wallet = typeof wallets.$inferSelect;
export type Transaction = typeof transactions.$inferSelect;

export type CreateWalletRequest = { userId: string };
export type TransferRequest = {
  recipientAddress: string;
  amount: string;
};

export type WalletResponse = Wallet & { transactions?: Transaction[] };
export type MiningStatusResponse = {
  isMining: boolean;
  hashrate: number;
  totalMined: string;
};

export const WS_EVENTS = {
  MINING_UPDATE: 'mining_update',
  NEW_BLOCK: 'new_block',
} as const;
