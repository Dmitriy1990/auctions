import type { z } from 'zod';
import { auctionFiltersSchema } from './filters.schema';

export type AuctionFilters = z.infer<typeof auctionFiltersSchema>;
