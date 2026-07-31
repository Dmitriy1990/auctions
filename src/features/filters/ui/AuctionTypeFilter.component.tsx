import { AuctionType } from '@/shared/api/model';
import type { AuctionFilters } from '../model';

interface Props {
  value: AuctionFilters['auc_type'];
  onChange: (value: AuctionFilters['auc_type']) => void;
}

const typeLabels: Record<string, string> = {
  [AuctionType.Request]: 'Заявочный',
  [AuctionType.Up]: 'На повышение',
  [AuctionType.Down]: 'На понижение',
  [AuctionType.FixPrice]: 'Фикс. цена',
};

export function AuctionTypeFilterComponent({ value, onChange }: Props) {
  return (
    <select
      className="h-8 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
      value={value ?? ''}
      onChange={(e) => {
        const next = e.target.value;
        onChange(next ? (next as AuctionFilters['auc_type']) : undefined);
      }}>
      <option value="">Все типы</option>
      {Object.entries(typeLabels).map(([key, label]) => (
        <option key={key} value={key}>
          {label}
        </option>
      ))}
    </select>
  );
}
