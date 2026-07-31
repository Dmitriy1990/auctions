import { Badge } from '@/shared/ui';

interface AuctionTypeBadgeProps {
  type?: string | null;
}

const typeMap: Record<
  string,
  {
    label: string;
    className: string;
  }
> = {
  Request: {
    label: 'Запрос',
    className: 'bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-100',
  },
  Up: {
    label: 'На повышение',
    className: 'bg-green-100 text-green-800 border-green-200 hover:bg-green-100',
  },
  Down: {
    label: 'На понижение',
    className: 'bg-orange-100 text-orange-800 border-orange-200 hover:bg-orange-100',
  },
  FixPrice: {
    label: 'Фикс. цена',
    className: 'bg-violet-100 text-violet-800 border-violet-200 hover:bg-violet-100',
  },
};

export function AuctionTypeBadgeComponent({ type }: AuctionTypeBadgeProps) {
  const current = type ? typeMap[type] : undefined;

  return (
    <Badge variant="outline" className={current?.className}>
      {current?.label ?? type ?? 'Неизвестно'}
    </Badge>
  );
}
