import { Card, CardContent, CardHeader } from '@/shared/ui';
import { Users, EyeOff } from 'lucide-react';
import { BetRowComponent } from '@/entities/bet';
import type { BetItem } from '@/shared/api/model';

interface Props {
  bets?: BetItem[];
  hideHistory?: boolean;
  uniqTransporters?: number;
  activeCount?: number;
  totalCount?: number;
}

export function BetsTableWidgetComponent({
  bets,
  hideHistory,
  uniqTransporters,
  activeCount,
  totalCount,
}: Props) {
  const list = bets ?? [];
  const headerClass = 'text-left p-4 text-xs font-medium text-muted-foreground uppercase tracking-wide';

  if (hideHistory) {
    const mine = list.filter((b) => b.subscriber_id === 99999);
    return (
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-semibold">Ставки</h3>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-800">
              <EyeOff className="h-3 w-3" /> История скрыта
            </span>
          </div>
          <p className="text-sm text-muted-foreground">
            Доступна только информация по вашим ставкам
          </p>
        </CardHeader>
        <CardContent>
          {mine.length === 0 ? (
            <div className="rounded-lg border p-8 text-center text-muted-foreground">
              У вас пока нет ставок
            </div>
          ) : (
            <div className="space-y-2">
              {mine.map((b) => (
                <BetRowComponent
                  key={b.id}
                  carrier={b.organization_name ?? b.contact_name ?? null}
                  price={b.price_with_vat}
                  vatIncluded={!b.price_no_vat || b.price_no_vat < (b.price_with_vat ?? 0)}
                  rank={b.place}
                  winner={b.is_win}
                  cancelled={b.is_rejected || !!b.cancel_reason}
                  cancelReason={b.cancel_reason || (b.is_rejected ? 'Отклонена организатором' : null)}
                />
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-semibold">Ставки</h3>
          <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5">
              <Users className="h-3 w-3" />
              {uniqTransporters ? `${uniqTransporters} уч.` : 'Участники скрыты'}
            </span>
            {activeCount != null && (
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-emerald-800">
                Активных: {activeCount}
              </span>
            )}
            {totalCount != null && (
              <span className="rounded-full bg-muted px-2 py-0.5">
                Всего: {totalCount}
              </span>
            )}
            {totalCount == null && list.length > 0 && (
              <span className="rounded-full bg-muted px-2 py-0.5">
                Всего: {list.length}
              </span>
            )}
          </div>
        </div>
      </CardHeader>

      <CardContent>
        {list.length === 0 ? (
          <div className="rounded-lg border p-8 text-center text-muted-foreground">
            Ставок пока нет — сделайте первую!
          </div>
        ) : (
          <div className="overflow-x-auto rounded-lg border">
            <table className="min-w-full divide-y">
              <thead className="bg-muted/50">
                <tr>
                  <th className={headerClass}>Перевозчик</th>
                  <th className={headerClass}>Цена</th>
                  <th className={headerClass}>Место</th>
                  <th className={headerClass}>Статус</th>
                  <th className={headerClass}>Примечание</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {list.map((b) => (
                  <BetRowComponent
                    key={b.id}
                    carrier={b.organization_name ?? b.contact_name ?? null}
                    price={b.price_with_vat}
                    priceNoVat={b.price_no_vat}
                    vatIncluded={!b.price_no_vat || b.price_no_vat < (b.price_with_vat ?? 0)}
                    rank={b.place}
                    winner={b.is_win}
                    cancelled={b.is_rejected || !!b.cancel_reason}
                    cancelReason={b.cancel_reason || (b.is_rejected ? 'Отклонена организатором' : null)}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
