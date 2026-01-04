import { db } from "./db";
import {
  wallets, transactions,
  type Wallet,
  type Transaction
} from "@shared/schema";
import { eq, sql, desc } from "drizzle-orm";
import { randomBytes } from "crypto";

export interface IStorage {
  // Wallet
  getWallet(userId: string): Promise<Wallet | undefined>;
  createWallet(userId: string): Promise<Wallet>;
  updateBalance(walletId: number, amountChange: string): Promise<Wallet>;
  
  // Transaction
  createTransaction(walletId: number, type: string, amount: string, recipient?: string): Promise<Transaction>;
  getTransactions(walletId: number): Promise<Transaction[]>;
}

export class DatabaseStorage implements IStorage {
  async getWallet(userId: string): Promise<Wallet | undefined> {
    const [wallet] = await db.select().from(wallets).where(eq(wallets.userId, userId));
    return wallet;
  }

  async createWallet(userId: string): Promise<Wallet> {
    const address = '0x' + randomBytes(20).toString('hex');
    const [wallet] = await db.insert(wallets).values({
      userId,
      address,
      balance: "0",
      hashrate: 0
    }).returning();
    return wallet;
  }

  async updateBalance(walletId: number, amountChange: string): Promise<Wallet> {
    const [wallet] = await db
      .update(wallets)
      .set({ 
        balance: sql`${wallets.balance} + ${amountChange}` 
      })
      .where(eq(wallets.id, walletId))
      .returning();
    return wallet;
  }

  async createTransaction(walletId: number, type: string, amount: string, recipient?: string): Promise<Transaction> {
    const [tx] = await db.insert(transactions).values({
      walletId,
      type,
      amount,
      recipientAddress: recipient
    }).returning();
    return tx;
  }

  async getTransactions(walletId: number): Promise<Transaction[]> {
    return await db.select()
      .from(transactions)
      .where(eq(transactions.walletId, walletId))
      .orderBy(desc(transactions.timestamp))
      .limit(50);
  }
}

export const storage = new DatabaseStorage();
