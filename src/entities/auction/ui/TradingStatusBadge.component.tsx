import { Badge } from '@/shared/ui';

interface TradingStatusBadgeProps {
  status?: string | null;
}

const tradingStatusMap: Record<
  string,
  {
    label: string;
    className: string;
  }
> = {
  Leading: {
    label: 'Лидер',
    className: 'bg-green-100 text-green-800 border-green-200 hover:bg-green-100',
  },
  Losing: {
    label: 'Проигрывает',
    className: 'bg-orange-100 text-orange-800 border-orange-200 hover:bg-orange-100',
  },
  Winner: {
    label: 'Победитель',
    className: 'bg-emerald-100 text-emerald-800 border-emerald-200 hover:bg-emerald-100',
  },
  Participant: {
    label: 'Участвует',
    className: 'bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-100',
  },
  NoBid: {
    label: 'Нет ставки',
    className: 'bg-gray-100 text-gray-700 border-gray-200 hover:bg-gray-100',
  },
};

export function TradingStatusBadgeComponent({ status }: TradingStatusBadgeProps) {
  const current = status ? tradingStatusMap[status] : undefined;

  return (
    <Badge variant="outline" className={current?.className}>
      {current?.label ?? status ?? 'Нет данных'}
    </Badge>
  );
}
