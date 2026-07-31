import { AuctionStatus } from '@/shared/api/model';
import type { AuctionFilters } from '../model';

interface Props {
  statuses: AuctionFilters['statuses'];
  onChange: (statuses: AuctionFilters['statuses']) => void;
}

const statusLabels: Record<string, string> = {
  [AuctionStatus.Planning]: 'Планирование',
  [AuctionStatus.Auction]: 'Торги идут',
  [AuctionStatus.DeterminateWinner]: 'Определение победителя',
  [AuctionStatus.WaitDeal]: 'Ожидание сделки',
  [AuctionStatus.InProgress]: 'В работе',
  [AuctionStatus.Finished]: 'Завершён',
  [AuctionStatus.Stopped]: 'Остановлен',
  [AuctionStatus.Canceled]: 'Отменён',
};

export function StatusFilterComponent({ statuses, onChange }: Props) {
  const handleToggle = (status: string) => {
    if (statuses.includes(status)) {
      onChange(statuses.filter((s) => s !== status));
    } else {
      onChange([...statuses, status]);
    }
  };

  return (
    <div className="flex flex-wrap gap-2">
      {Object.entries(statusLabels).map(([key, label]) => (
        <label key={key} className="flex items-center gap-1 text-sm">
          <input
            type="checkbox"
            checked={statuses.includes(key)}
            onChange={() => handleToggle(key)}
            className="h-4 w-4 rounded border-input"
          />
          {label}
        </label>
      ))}
    </div>
  );
}
