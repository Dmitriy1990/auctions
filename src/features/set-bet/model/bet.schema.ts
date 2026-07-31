import { z } from 'zod';

export interface CreateBetSchemaOptions {
  min?: number;
  max?: number;
  step?: number;
}

export const createBetSchema = ({ min, max, step }: CreateBetSchemaOptions = {}) =>
  z.object({
    price: z.coerce
      .number({ message: 'Введите цену' })
      .refine((value) => !Number.isNaN(value), {
        message: 'Введите цену',
      })
      .refine((value) => value > 0, {
        message: 'Цена должна быть больше 0',
      })
      .refine((value) => (min == null ? true : value >= min), {
        message: `Минимальная цена ${min}`,
      })
      .refine((value) => (max == null ? true : value <= max), {
        message: `Максимальная цена ${max}`,
      })
      .refine(
        (value) => (step == null || min == null ? true : (value - min) % step === 0),
        {
          message: `Шаг ставки ${step}`,
        },
      ),
  });

export type BetForm = z.infer<ReturnType<typeof createBetSchema>>;
