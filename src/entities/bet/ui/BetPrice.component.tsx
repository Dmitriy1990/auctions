import { Badge } from '@/shared/ui';
import { formatPrice } from '@/shared/lib/format-price';

interface BetPriceProps {
  price?: number | null;
  priceNoVat?: number | null;
  vatIncluded?: boolean | null;
  currency?: string;
}

export function BetPriceComponent({
  price,
  priceNoVat,
  vatIncluded,
  currency = '₽',
}: BetPriceProps) {
  const formatted = formatPrice(price, { currency });
  const formattedNoVat = priceNoVat == null ? null : formatPrice(priceNoVat, { currency });

  return (
    <div className="flex flex-col gap-1">
      <span className="font-semibold">{formatted}</span>
      {formattedNoVat && !vatIncluded && (
        <span className="text-xs text-muted-foreground">
          Без НДС: {formattedNoVat}
        </span>
      )}
      {formattedNoVat && vatIncluded && (
        <span className="text-xs text-muted-foreground">
          С НДС {formatted} • Без НДС {formattedNoVat}
        </span>
      )}
      <Badge variant="secondary" className="w-fit">
        {vatIncluded ? 'С НДС' : 'Без НДС'}
      </Badge>
    </div>
  );
}
