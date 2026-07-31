import { Card, CardContent, CardHeader } from '@/shared/ui';

import { AuctionCargoComponent } from '@/entities/auction/ui/AuctionCargo.component';
import { AuctionPriceComponent } from '@/entities/auction/ui/AuctionPrice.component';
import { AuctionRouteComponent } from '@/entities/auction/ui/AuctionRoute.component';
import { AuctionStatusBadgeComponent } from '@/entities/auction/ui/AuctionStatusBadge.component';
import { AuctionTypeBadgeComponent } from '@/entities/auction/ui/AuctionTypeBadge.component';

import type {
  AuctionShowResponse,
  AuctionListItem,
  AuctionListItemMainAucType,
  AuctionListItemTradingPriceProperty,
  AuctionListItemTradingYourProperty,
} from '@/shared/api/model';

interface Props {
  auction: AuctionShowResponse;
}

export function AuctionDetailsWidgetComponent({ auction }: Props) {
  const listItem: AuctionListItem = {
    main: {
      cargo_num: auction.main?.cargo_num,
      auc_type: auction.main?.auc_type as unknown as AuctionListItemMainAucType,
      price_per_km: auction.trading?.price?.price_per_km ?? null,
    },
    route: {
      load: auction.routes?.[0]
        ? {
            city:
              auction.routes[0].location?.city_name ??
              auction.routes[0].location?.city_full_name ??
              '',
            date: auction.routes[0].start_date ?? '',
          }
        : undefined,
      unload: auction.routes?.[auction.routes.length - 1]
        ? {
            city:
              auction.routes[auction.routes.length - 1].location?.city_name ??
              auction.routes[auction.routes.length - 1].location?.city_full_name ??
              '',
            date: auction.routes[auction.routes.length - 1].end_date ?? '',
          }
        : undefined,
    },
    cargo: {
      body_type: auction.cargo?.body_type,
      truck_count: auction.cargo?.truck_count,
      weight: undefined,
      volume: undefined,
      name: undefined,
    },
    trading: {
      status: auction.trading?.status,
      price: auction.trading?.price as unknown as AuctionListItemTradingPriceProperty,
      can_set_bet: auction.trading?.can_set_bet,
      your: auction.trading?.your as unknown as AuctionListItemTradingYourProperty,
    },
  };

  return (
    <Card>
      <CardHeader className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground">№ заявки</p>

            <h2 className="text-2xl font-bold">{auction.main?.cargo_num ?? '—'}</h2>
          </div>

          <div className="flex gap-2">
            <AuctionTypeBadgeComponent type={auction.main?.auc_type} />
            <AuctionStatusBadgeComponent status={auction.trading?.status} />
          </div>
        </div>
      </CardHeader>

      <CardContent className="grid gap-6 md:grid-cols-2">
        <AuctionRouteComponent
          loadCity={listItem.route?.load?.city}
          unloadCity={listItem.route?.unload?.city}
          loadDate={listItem.route?.load?.date}
          unloadDate={listItem.route?.unload?.date}
        />

        <AuctionCargoComponent auction={listItem} />

        <div className="md:col-span-2">
          <AuctionPriceComponent
            currentPrice={auction.trading?.price?.current}
            step={auction.trading?.price?.step}
            currency={
              auction.payment?.currency_code
                ? Number(auction.payment.currency_code) === 643
                  ? '₽'
                  : '$'
                : '₽'
            }
          />
        </div>
      </CardContent>
    </Card>
  );
}
