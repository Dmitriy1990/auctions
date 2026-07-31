import type { AuctionListItem } from '@/shared/api/model';

interface Props {
  auction: AuctionListItem;
}

export function AuctionCargoComponent({ auction }: Props) {
  const cargo = auction.cargo;

  return (
    <section className="space-y-2">
      <h4 className="text-sm font-medium text-muted-foreground">Груз</h4>

      <div className="grid grid-cols-2 gap-3 rounded-lg border p-4">
        <div>
          <p className="text-xs text-muted-foreground">Наименование</p>
          <p className="font-medium">{cargo?.name || '—'}</p>
        </div>

        <div>
          <p className="text-xs text-muted-foreground">Тип кузова</p>
          <p className="font-medium">{cargo?.body_type || '—'}</p>
        </div>

        <div>
          <p className="text-xs text-muted-foreground">Вес</p>
          <p className="font-medium">{cargo?.weight ? `${cargo.weight} т` : '—'}</p>
        </div>

        <div>
          <p className="text-xs text-muted-foreground">Объём</p>
          <p className="font-medium">{cargo?.volume ? `${cargo.volume} м³` : '—'}</p>
        </div>
      </div>
    </section>
  );
}
