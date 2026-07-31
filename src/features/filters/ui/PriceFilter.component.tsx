import { Input } from '@/shared/ui/input';

interface Props {
  priceFrom?: number;
  priceTo?: number;
  onChange: (field: 'price_from' | 'price_to', value?: number) => void;
}

export function PriceFilterComponent({ priceFrom, priceTo, onChange }: Props) {
  return (
    <div className="grid grid-cols-2 gap-2">
      <Input
        type="number"
        placeholder="Цена от"
        value={priceFrom ?? ''}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          onChange('price_from', e.target.value ? Number(e.target.value) : undefined)
        }
      />

      <Input
        type="number"
        placeholder="Цена до"
        value={priceTo ?? ''}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
          onChange('price_to', e.target.value ? Number(e.target.value) : undefined)
        }
      />
    </div>
  );
}
