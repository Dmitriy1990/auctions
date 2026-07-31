import { describe, expect, it } from 'vitest';

import { auctionFiltersSchema } from '@/features/filters/model';

describe('auctionFiltersSchema', () => {
  it('parses booleans, numbers and arrays from search params', () => {
    const parsed = auctionFiltersSchema.parse({
      cargo_num: '  12345  ',
      statuses: ['Auction', '5'],
      is_available: 'true',
      is_bidder: '0',
      price_from: '1500',
      price_to: '2500',
      page: '3',
      pageSize: '12',
    });

    expect(parsed).toEqual({
      cargo_num: '12345',
      status: undefined,
      statuses: ['Auction', '5'],
      auc_type: undefined,
      load_city: '',
      unload_city: '',
      load_date_from: undefined,
      load_date_to: undefined,
      is_available: true,
      is_bidder: false,
      price_from: 1500,
      price_to: 2500,
      page: 3,
      pageSize: 12,
    });
  });

  it('falls back to defaults for empty values', () => {
    const parsed = auctionFiltersSchema.parse({
      statuses: '',
      is_available: '',
      price_from: '',
    });

    expect(parsed.statuses).toEqual([]);
    expect(parsed.is_available).toBe(false);
    expect(parsed.price_from).toBeUndefined();
    expect(parsed.page).toBe(1);
    expect(parsed.pageSize).toBe(20);
  });
});
