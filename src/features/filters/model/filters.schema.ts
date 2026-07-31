import { z } from 'zod';

/** URL search params serialize booleans as "true"/"false"; Boolean("false") === true. */
const searchBoolean = z.preprocess((value) => {
  if (value === true || value === 'true' || value === '1' || value === 1) return true;
  if (value === false || value === 'false' || value === '0' || value === 0) return false;
  if (value == null || value === '') return false;
  return value;
}, z.boolean());

const optionalSearchNumber = z.preprocess((value) => {
  if (value == null || value === '') return undefined;
  const num = typeof value === 'number' ? value : Number(value);
  return Number.isNaN(num) ? undefined : num;
}, z.number().min(0).optional());

export const auctionFiltersSchema = z.object({
  cargo_num: z.string().trim().default(''),

  status: z.string().optional(),

  statuses: z.preprocess((value) => {
    if (value == null || value === '') return [];
    return Array.isArray(value) ? value.map(String) : [String(value)];
  }, z.array(z.string()).default([])),

  auc_type: z.enum(['Request', 'Up', 'Down', 'FixPrice']).optional(),

  load_city: z.string().default(''),

  unload_city: z.string().default(''),

  load_date_from: z.string().optional(),

  load_date_to: z.string().optional(),

  is_available: searchBoolean.default(false),

  is_bidder: searchBoolean.default(false),

  price_from: optionalSearchNumber,

  price_to: optionalSearchNumber,

  page: z.coerce.number().int().min(1).default(1),

  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

export type AuctionFilters = z.infer<typeof auctionFiltersSchema>;
