import { Badge } from '@/shared/ui';

interface AuctionStatusBadgeProps {
  status?: string | null;
}

const statusMap: Record<
  string,
  {
    label: string;
    className: string;
  }
> = {
  ACTIVE: {
    label: 'Активен',
    className: 'bg-green-100 text-green-800 border-green-200 hover:bg-green-100',
  },
  FINISHED: {
    label: 'Завершён',
    className: 'bg-gray-100 text-gray-800 border-gray-200 hover:bg-gray-100',
  },
  CANCELLED: {
    label: 'Отменён',
    className: 'bg-red-100 text-red-800 border-red-200 hover:bg-red-100',
  },
  DRAFT: {
    label: 'Черновик',
    className: 'bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-100',
  },
};

export function AuctionStatusBadgeComponent({ status }: AuctionStatusBadgeProps) {
  const current = status ? statusMap[status] : undefined;

  return (
    <Badge variant="outline" className={current?.className}>
      {current?.label ?? status ?? 'Неизвестно'}
    </Badge>
  );
}
