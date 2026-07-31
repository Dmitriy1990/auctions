import { describe, expect, it } from 'vitest';

import { buildAuctionsRequest } from '@/shared/api/lib/build-auctions-request';

describe('buildAuctionsRequest', () => {
  it('maps applied filters to API request payload', () => {
    const request = buildAuctionsRequest({
      cargo_num: 'A-42',
      status: undefined,
      statuses: ['Auction', '5', 'bad-value'],
      auc_type: 'Down',
      load_city: 'Пермь',
      unload_city: '',
      load_date_from: '2026-07-01',
      load_date_to: '2026-07-15',
      is_available: true,
      is_bidder: false,
      price_from: 1000,
      price_to: 2000,
      page: 2,
      pageSize: 50,
    });

    expect(request).toEqual({
      page: 2,
      per_page: 50,
      cargo_num: 'A-42',
      statuses: [2, 5],
      auc_type: ['Down'],
      load_city: 'Пермь',
      unload_city: undefined,
      load_date_from: '2026-07-01',
      load_date_to: '2026-07-15',
      is_available: true,
      is_bidder: undefined,
      current_price_from: 1000,
      current_price_to: 2000,
    });
  });

  it('omits empty optional fields', () => {
    const request = buildAuctionsRequest({
      cargo_num: '',
      status: undefined,
      statuses: [],
      auc_type: undefined,
      load_city: '',
      unload_city: '',
      load_date_from: undefined,
      load_date_to: undefined,
      is_available: false,
      is_bidder: false,
      price_from: undefined,
      price_to: undefined,
      page: 1,
      pageSize: 20,
    });

    expect(request).toEqual({
      page: 1,
      per_page: 20,
      cargo_num: undefined,
      statuses: undefined,
      auc_type: undefined,
      load_city: undefined,
      unload_city: undefined,
      load_date_from: undefined,
      load_date_to: undefined,
      is_available: undefined,
      is_bidder: undefined,
      current_price_from: undefined,
      current_price_to: undefined,
    });
  });
});
