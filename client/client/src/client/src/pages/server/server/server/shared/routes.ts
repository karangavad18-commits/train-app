import { z } from 'zod';
import { stations, trains, insertStationSchema, insertTrainSchema } from './schema';

export const api = {
  stations: {
    list: {
      method: 'GET' as const,
      path: '/api/stations',
      responses: {
        200: z.array(z.custom<typeof stations.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/stations/:id',
      responses: {
        200: z.custom<typeof stations.$inferSelect>(),
        404: z.object({ message: z.string() }),
      },
    },
  },
  trains: {
    list: {
      method: 'GET' as const,
      path: '/api/trains',
      input: z.object({
        status: z.string().optional(),
      }).optional(),
      responses: {
        200: z.array(z.custom<typeof trains.$inferSelect>()),
      },
    },
    get: {
      method: 'GET' as const,
      path: '/api/trains/:id',
      responses: {
        200: z.custom<typeof trains.$inferSelect>(), // In reality, this might be TrainWithStations
        404: z.object({ message: z.string() }),
      },
    },
    update: {
      method: 'PATCH' as const,
      path: '/api/trains/:id',
      input: insertTrainSchema.partial(),
      responses: {
        200: z.custom<typeof trains.$inferSelect>(),
        404: z.object({ message: z.string() }),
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
