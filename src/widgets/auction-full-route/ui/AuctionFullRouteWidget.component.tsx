import { Card, CardContent, CardHeader } from '@/shared/ui';
import { MapPinned } from 'lucide-react';

import type { AuctionShowResponse } from '@/shared/api/model';

interface Props {
  auction: AuctionShowResponse;
}

const formatDate = (value?: string | null) => {
  if (!value) return '—';

  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(value));
};

export function AuctionFullRouteWidgetComponent({ auction }: Props) {
  const routes = auction.routes ?? [];

  return (
    <Card>
      <CardHeader>
        <h3 className="flex items-center gap-2 text-lg font-semibold">
          <MapPinned className="h-5 w-5" />
          Маршрут
        </h3>
      </CardHeader>

      <CardContent>
        {routes.length === 0 ? (
          <p className="text-sm text-muted-foreground">Точки маршрута не указаны</p>
        ) : (
          <ol className="space-y-3">
            {routes.map((point, index) => (
              <li
                key={`${point.row_num ?? index}-${point.location?.city_name ?? ''}`}
                className="rounded-md border p-3">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground">
                      Точка {point.row_num ?? index + 1}
                      {point.op_type ? ` · ${point.op_type}` : ''}
                    </p>
                    <p className="font-medium">
                      {point.location?.city_full_name ??
                        point.location?.city_name ??
                        'Город не указан'}
                    </p>
                    {point.location?.loading_address && (
                      <p className="text-sm text-muted-foreground">
                        {point.location.loading_address}
                      </p>
                    )}
                  </div>

                  <div className="text-right text-sm text-muted-foreground">
                    <p>с {formatDate(point.start_date)}</p>
                    <p>по {formatDate(point.end_date)}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        )}
      </CardContent>
    </Card>
  );
}
