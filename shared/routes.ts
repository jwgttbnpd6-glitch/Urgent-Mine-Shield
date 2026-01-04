import { z } from 'zod';
import { insertUserSchema, users, wallets, transactions } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
  insufficientFunds: z.object({
    message: z.string(),
  }),
};

export const api = {
  auth: {
    // Standard Replit Auth usually handles this, but having a 'me' endpoint is good practice
    me: {
      method: 'GET' as const,
      path: '/api/user',
      responses: {
        200: z.custom<typeof users.$inferSelect>(),
        401: errorSchemas.validation, // Unauthorized
      },
    },
  },
  wallet: {
    get: {
      method: 'GET' as const,
      path: '/api/wallet',
      responses: {
        200: z.custom<typeof wallets.$inferSelect & { transactions: typeof transactions.$inferSelect[] }>(),
        404: errorSchemas.notFound,
      },
    },
    transfer: {
      method: 'POST' as const,
      path: '/api/wallet/transfer',
      input: z.object({
        recipientAddress: z.string(),
        amount: z.string(),
      }),
      responses: {
        200: z.custom<typeof transactions.$inferSelect>(),
        400: errorSchemas.validation, // or insufficient funds
      },
    },
  },
  mining: {
    start: {
      method: 'POST' as const,
      path: '/api/mining/start',
      responses: {
        200: z.object({ status: z.literal('started') }),
      },
    },
    stop: {
      method: 'POST' as const,
      path: '/api/mining/stop',
      responses: {
        200: z.object({ status: z.literal('stopped') }),
      },
    },
    status: {
      method: 'GET' as const,
      path: '/api/mining/status',
      responses: {
        200: z.object({
          isMining: z.boolean(),
          hashrate: z.number(),
          totalMined: z.string(),
        }),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
