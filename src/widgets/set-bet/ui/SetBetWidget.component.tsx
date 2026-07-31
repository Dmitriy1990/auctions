import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { SetBetFormComponent } from '@/features/set-bet';
import { createBetSchema, type BetForm } from '@/features/set-bet/model';
import { useSetBet } from '@/features/set-bet/model/useSetBet';

import type { AuctionShowResponse } from '@/shared/api/model';

interface Props {
  auction: AuctionShowResponse;
}

export function SetBetWidgetComponent({ auction }: Props) {
  const price = auction.trading?.price;
  const settings = auction.trading?.settings;
  const auctionUuid = auction.main?.order_uid ?? String(auction.main?.id ?? '');
  const canSetBet = !!auction.trading?.can_set_bet;

  const min = price?.min ?? undefined;
  const max = price?.max ?? undefined;
  const step = price?.step ?? settings?.coefficient ?? undefined;
  const availablePrice = price?.available ?? undefined;
  const lastBet = auction.trading?.your?.last_bet ?? undefined;

  const schema = useMemo(() => createBetSchema({ min, max, step }), [min, max, step]);

  const initialPrice = lastBet ?? availablePrice ?? min;

  const form = useForm<BetForm>({
    resolver: zodResolver(schema) as never,
    defaultValues: {
      price: initialPrice as BetForm['price'],
    },
  });

  useEffect(() => {
    form.reset({
      price: initialPrice as BetForm['price'],
    });
  }, [form, initialPrice]);

  const { mutateAsync, isPending } = useSetBet(auctionUuid);

  if (!canSetBet) {
    return null;
  }

  const onSubmit = async (values: BetForm) => {
    if (!values.price) return;
    await mutateAsync(Number(values.price));
  };

  return (
    <section className="rounded-xl border p-6">
      <h2 className="mb-4 text-xl font-semibold">Сделать ставку</h2>

      <SetBetFormComponent
        form={form}
        loading={isPending}
        min={min ?? null}
        max={max ?? null}
        step={step ?? null}
        availablePrice={availablePrice ?? null}
        onSubmit={onSubmit}
      />
    </section>
  );
}
