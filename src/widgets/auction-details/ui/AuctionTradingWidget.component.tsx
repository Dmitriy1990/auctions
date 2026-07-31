import { Card, CardContent, CardHeader } from '@/shared/ui';
import { Gavel, Clock } from 'lucide-react';

import type { AuctionShowResponse } from '@/shared/api/model';
import { AuctionStatusBadgeComponent } from '@/entities/auction/ui/AuctionStatusBadge.component';

interface Props {
  auction: AuctionShowResponse;
}

const formatDateTime = (value?: string | null) => {
  if (!value) return '—';

  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value));
};

export function AuctionTradingWidgetComponent({ auction }: Props) {
  const trading = auction.trading;

  return (
    <Card>
      <CardHeader>
        <h3 className="flex items-center gap-2 text-lg font-semibold">
          <Gavel className="h-5 w-5" />
          Торги
        </h3>
      </CardHeader>

      <CardContent className="grid gap-3 sm:grid-cols-2">
        <div className="flex items-center justify-between rounded-md border p-3">
          <span className="text-sm text-muted-foreground">Статус</span>
          <AuctionStatusBadgeComponent status={trading?.status} />
        </div>

        <div className="flex items-center justify-between rounded-md border p-3">
          <span className="flex items-center gap-1 text-sm text-muted-foreground">
            <Clock className="h-3.5 w-3.5" /> Начало
          </span>
          <span className="text-sm font-medium">{formatDateTime(trading?.start_time)}</span>
        </div>

        <div className="flex items-center justify-between rounded-md border p-3">
          <span className="flex items-center gap-1 text-sm text-muted-foreground">
            <Clock className="h-3.5 w-3.5" /> Окончание
          </span>
          <span className="text-sm font-medium">{formatDateTime(trading?.stop_time)}</span>
        </div>

        <div className="flex items-center justify-between rounded-md border p-3">
          <span className="text-sm text-muted-foreground">Ставка доступна</span>
          <span className="text-sm font-medium">{trading?.can_set_bet ? 'Да' : 'Нет'}</span>
        </div>
      </CardContent>
    </Card>
  );
}
