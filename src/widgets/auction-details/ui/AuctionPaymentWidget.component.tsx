import { Card, CardContent, CardHeader } from '@/shared/ui';
import { Wallet, Clock } from 'lucide-react';
import type { AuctionShowResponse } from '@/shared/api/model';
import { PaymentDelayType } from '@/shared/api/model';

interface Props {
  auction: AuctionShowResponse;
}

export function AuctionPaymentWidgetComponent({ auction }: Props) {
  const p = auction.payment;
  const currencyCode = p?.currency_code;
  const currencyLabel =
    currencyCode === '643' || Number(currencyCode) === 643
      ? '₽'
      : currencyCode === '840' || Number(currencyCode) === 840
        ? '$'
        : String(currencyCode ?? '₽');
  const cur = auction.trading?.price?.current;
  const curNoVat = auction.trading?.price?.current_no_vat;
  const vat =
    cur != null && curNoVat != null ? Number((Number(cur) - Number(curNoVat)).toFixed(2)) : null;
  const isCalendar = p?.delay_type === PaymentDelayType.CalendarDays;
  const isWork = p?.delay_type === PaymentDelayType.WorkDays;

  return (
    <Card>
      <CardHeader>
        <h3 className="flex items-center gap-2 text-lg font-semibold">
          <Wallet className="h-5 w-5" />
          Условия оплаты
        </h3>
      </CardHeader>

      <CardContent className="grid gap-4 md:grid-cols-2">
        <dl className="space-y-2 text-sm">
          <div className="flex items-center justify-between rounded-md border p-2">
            <dt className="flex items-center gap-1 text-muted-foreground">
              <Wallet className="h-3.5 w-3.5" /> Валюта
            </dt>
            <dd className="font-medium">{currencyLabel}</dd>
          </div>
          <div className="flex items-center justify-between rounded-md border p-2">
            <dt className="flex items-center gap-1 text-muted-foreground">
              <Wallet className="h-3.5 w-3.5" /> Форма
            </dt>
            <dd className="font-medium">{p?.form ?? p?.condition_predefined ?? '—'}</dd>
          </div>
          <div className="flex items-center justify-between rounded-md border p-2">
            <dt className="flex items-center gap-1 text-muted-foreground">
              <Clock className="h-3.5 w-3.5" /> Отсрочка
            </dt>
            <dd className="font-medium text-right">
              {(p?.delay ?? 0) > 0
                ? `${p.delay} ${isCalendar ? 'календ. дн.' : isWork ? 'раб. дн.' : 'дн.'}`
                : 'Без отсрочки'}
            </dd>
          </div>
          <div className="flex items-center justify-between rounded-md border p-2">
            <dt className="text-muted-foreground">Предоплата</dt>
            <dd className="font-medium">{p?.prepay ?? '0%'}</dd>
          </div>
        </dl>

        {auction.trading?.price && (
          <div className="rounded-md border p-3 text-sm">
            <ul className="space-y-2">
              <li className="flex justify-between">
                <span className="text-xs text-muted-foreground">Текущая цена</span>
                <span className="font-semibold">
                  {cur?.toLocaleString('ru-RU') ?? '—'} {currencyLabel}
                </span>
              </li>

              <li className="flex justify-between">
                <span className="text-xs text-muted-foreground">Без НДС</span>
                <span className="font-semibold">
                  {curNoVat?.toLocaleString('ru-RU') ?? '—'} {currencyLabel}
                </span>
              </li>

              <li className="flex justify-between">
                <span className="text-xs text-muted-foreground">НДС</span>
                <span className="font-semibold">
                  {vat?.toLocaleString('ru-RU') ?? '—'} {currencyLabel}
                </span>
              </li>

              <li className="flex justify-between">
                <span className="text-xs text-muted-foreground">За км</span>
                <span className="font-semibold">
                  {auction.trading.price.price_per_km ?? '—'} {currencyLabel}
                </span>
              </li>
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
