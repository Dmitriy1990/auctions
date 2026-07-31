import type { UseFormReturn } from 'react-hook-form';

import type { BetForm } from '../model';

import { BetHintsComponent } from './BetHints.component';
import { BetPriceInputComponent } from './BetPriceInput.component';
import { SubmitBetButtonComponent } from './SubmitBetButton.component';

interface Props {
  form: UseFormReturn<BetForm>;
  loading?: boolean;

  min?: number | null;
  max?: number | null;
  step?: number | null;
  availablePrice?: number | null;

  onSubmit: (values: BetForm) => void;
}

export function SetBetFormComponent({
  form,
  loading,
  min,
  max,
  step,
  availablePrice,
  onSubmit,
}: Props) {
  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      <BetPriceInputComponent form={form} />

      <BetHintsComponent min={min} max={max} step={step} availablePrice={availablePrice} />

      <SubmitBetButtonComponent loading={loading} />
    </form>
  );
}
