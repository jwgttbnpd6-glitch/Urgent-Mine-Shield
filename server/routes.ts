import type { Express } from "express";
import type { Server } from "http";
import { setupAuth } from "./replit_integrations/auth";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

const miningSessions = new Map<string, { startTime: number, hashrate: number }>();

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  setupAuth(app);

  app.use('/api', async (req, res, next) => {
    if (req.isAuthenticated()) {
      const user = req.user as any;
      const userId = user.claims.sub;
      let wallet = await storage.getWallet(userId);
      if (!wallet) {
        wallet = await storage.createWallet(userId);
      }
    }
    next();
  });

  app.get(api.wallet.get.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const user = req.user as any;
    const userId = user.claims.sub;
    
    const wallet = await storage.getWallet(userId);
    if (!wallet) return res.sendStatus(404);

    const transactions = await storage.getTransactions(wallet.id);
    res.json({ ...wallet, transactions });
  });

  app.post(api.wallet.transfer.path, async (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const user = req.user as any;
    const userId = user.claims.sub;
    
    try {
      const { recipientAddress, amount } = api.wallet.transfer.input.parse(req.body);
      const wallet = await storage.getWallet(userId);
      if (!wallet) return res.sendStatus(404);

      if (parseFloat(wallet.balance) < parseFloat(amount)) {
        return res.status(400).json({ message: "Insufficient funds" });
      }

      await storage.updateBalance(wallet.id, `-${amount}`);
      await storage.createTransaction(wallet.id, 'transfer_out', amount, recipientAddress);

      res.json({ success: true, amount, recipientAddress });
    } catch (err) {
      res.status(400).json({ message: "Invalid request" });
    }
  });

  app.post(api.mining.start.path, (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const user = req.user as any;
    const userId = user.claims.sub;

    if (!miningSessions.has(userId)) {
      miningSessions.set(userId, {
        startTime: Date.now(),
        hashrate: Math.floor(Math.random() * 50) + 100 
      });
    }
    res.json({ status: 'started' });
  });

  app.post(api.mining.stop.path, (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const user = req.user as any;
    const userId = user.claims.sub;

    miningSessions.delete(userId);
    res.json({ status: 'stopped' });
  });

  app.get(api.mining.status.path, (req, res) => {
    if (!req.isAuthenticated()) return res.sendStatus(401);
    const user = req.user as any;
    const userId = user.claims.sub;
    
    const session = miningSessions.get(userId);
    res.json({
      isMining: !!session,
      hashrate: session ? session.hashrate : 0,
      totalMined: "0.00000000" 
    });
  });

  setInterval(async () => {
    for (const [userId, session] of miningSessions.entries()) {
      try {
        const wallet = await storage.getWallet(userId);
        if (wallet) {
          const reward = "0.00000100";
          await storage.updateBalance(wallet.id, reward);
          if (Math.random() > 0.9) {
             await storage.createTransaction(wallet.id, 'mining_reward', reward);
          }
        }
      } catch (e) {
        console.error(`Mining error for user ${userId}:`, e);
      }
    }
  }, 5000);

  return httpServer;
}
