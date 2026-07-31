import { Banknote, Coins } from 'lucide-react';
import { formatPrice } from '@/shared/lib/format-price';

interface AuctionPriceProps {
  currentPrice?: number | null;
  pricePerKm?: number | null;
  step?: number | null;
  currency?: string;
}

export function AuctionPriceComponent({
  currentPrice,
  pricePerKm,
  step,
  currency = '₽',
}: AuctionPriceProps) {
  return (
    <section className="space-y-3">
      <h4 className="text-sm font-medium text-muted-foreground">Стоимость</h4>

      <div className="grid gap-3 rounded-lg border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Banknote className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">Текущая цена</span>
          </div>

          <span className="font-semibold">{formatPrice(currentPrice, { currency })}</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Цена за км</span>

          <span>
            {formatPrice(pricePerKm, { currency, suffix: '/км' })}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Coins className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Шаг ставки</span>
          </div>

          <span>{formatPrice(step, { currency })}</span>
        </div>
      </div>
    </section>
  );
}
