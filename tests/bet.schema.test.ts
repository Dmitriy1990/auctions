import { describe, expect, it } from 'vitest';

import { createBetSchema } from '@/features/set-bet/model/bet.schema';

describe('createBetSchema', () => {
  it('accepts a valid price within min/max and matching step', () => {
    const schema = createBetSchema({ min: 100, max: 300, step: 50 });

    const result = schema.safeParse({ price: '200' });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.price).toBe(200);
    }
  });

  it('rejects a price below minimum', () => {
    const schema = createBetSchema({ min: 100 });

    const result = schema.safeParse({ price: '90' });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toBe('Минимальная цена 100');
    }
  });

  it('rejects a price that does not match step', () => {
    const schema = createBetSchema({ min: 100, step: 25 });

    const result = schema.safeParse({ price: '110' });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0]?.message).toBe('Шаг ставки 25');
    }
  });
});
