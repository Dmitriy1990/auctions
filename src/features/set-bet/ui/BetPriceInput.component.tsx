import { Controller, type UseFormReturn } from 'react-hook-form';
import type { ChangeEvent } from 'react';

import { Input } from '@/shared/ui';

import type { BetForm } from '../model';

interface Props {
  form: UseFormReturn<BetForm>;
}

export function BetPriceInputComponent({ form }: Props) {
  return (
    <Controller
      control={form.control}
      name="price"
      render={({ field, fieldState }) => (
        <div className="space-y-2">
          <Input
            type="number"
            name={field.name}
            ref={field.ref}
            value={field.value == null || Number.isNaN(Number(field.value)) ? '' : String(field.value)}
            onBlur={field.onBlur}
            onChange={(event: ChangeEvent<HTMLInputElement>) => {
              const next = event.target.value;
              field.onChange(next === '' ? undefined : Number(next));
            }}
            placeholder="Введите цену"
          />

          {fieldState.error && (
            <p className="text-sm text-destructive">{fieldState.error.message}</p>
          )}
        </div>
      )}
    />
  );
}
