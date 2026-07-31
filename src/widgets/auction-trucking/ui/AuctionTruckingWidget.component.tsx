import { Card, CardContent, CardHeader } from '@/shared/ui';
import { Truck } from 'lucide-react';

import type { AuctionShowResponse } from '@/shared/api/model';

interface Props {
  auction: AuctionShowResponse;
}

export function AuctionTruckingWidgetComponent({ auction }: Props) {
  const cargo = auction.cargo;
  const car = cargo?.car;

  return (
    <Card>
      <CardHeader>
        <h3 className="flex items-center gap-2 text-lg font-semibold">
          <Truck className="h-5 w-5" />
          Требования к перевозке
        </h3>
      </CardHeader>

      <CardContent className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-md border p-3">
          <p className="text-xs text-muted-foreground">Тип кузова</p>
          <p className="font-medium">{cargo?.body_type ?? '—'}</p>
        </div>

        <div className="rounded-md border p-3">
          <p className="text-xs text-muted-foreground">Кол-во ТС</p>
          <p className="font-medium">{cargo?.truck_count ?? '—'}</p>
        </div>

        <div className="rounded-md border p-3">
          <p className="text-xs text-muted-foreground">Дистанция</p>
          <p className="font-medium">
            {cargo?.distance != null ? `${cargo.distance} км` : '—'}
          </p>
        </div>

        <div className="rounded-md border p-3">
          <p className="text-xs text-muted-foreground">Тип ТС</p>
          <p className="font-medium">{car?.type ?? '—'}</p>
        </div>

        <div className="rounded-md border p-3">
          <p className="text-xs text-muted-foreground">Грузоподъёмность</p>
          <p className="font-medium">
            {car?.weight != null ? `${car.weight} т` : '—'}
          </p>
        </div>

        <div className="rounded-md border p-3">
          <p className="text-xs text-muted-foreground">Объём</p>
          <p className="font-medium">
            {car?.volume != null ? `${car.volume} м³` : '—'}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
