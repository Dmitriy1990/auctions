import { formatPrice } from '@/shared/lib/format-price';

interface Props {
  min?: number | null;
  max?: number | null;
  step?: number | null;
  availablePrice?: number | null;
}

export function BetHintsComponent({ min, max, step, availablePrice }: Props) {
  if (availablePrice == null && min == null && max == null && step == null) {
    return null;
  }

  return (
    <div className="space-y-1 rounded-md bg-muted p-3 text-sm text-muted-foreground">
      {availablePrice != null && (
        <p>
          Доступная цена:{' '}
          <span className="font-medium text-foreground">
            {formatPrice(availablePrice)}
          </span>
        </p>
      )}

      {step != null && (
        <p>
          Шаг ставки:{' '}
          <span className="font-medium text-foreground">{formatPrice(step)}</span>
        </p>
      )}

      {min != null && (
        <p>
          Минимум:{' '}
          <span className="font-medium text-foreground">{formatPrice(min)}</span>
        </p>
      )}

      {max != null && (
        <p>
          Максимум:{' '}
          <span className="font-medium text-foreground">{formatPrice(max)}</span>
        </p>
      )}
    </div>
  );
}
