import { Card, CardContent, CardFooter, CardHeader } from '@/shared/ui';
import { AuctionActionButtonComponent } from './AuctionActionButton.component';
import { AuctionCargoComponent } from './AuctionCargo.component';
import { AuctionPriceComponent } from './AuctionPrice.component';
import { AuctionRouteComponent } from './AuctionRoute.component';
import { AuctionStatusBadgeComponent } from './AuctionStatusBadge.component';
import { AuctionTypeBadgeComponent } from './AuctionTypeBadge.component';
import { TradingStatusBadgeComponent } from './TradingStatusBadge.component';

import type { AuctionListItem } from '@/shared/api/model';

interface Props {
  auction: AuctionListItem;
}

export function AuctionCardComponent({ auction }: Props) {
  return (
    <Card className="flex h-full flex-col">
      <CardHeader className="space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-muted-foreground">№ заявки</p>

            <h3 className="text-lg font-semibold">{auction.main?.cargo_num ?? '—'}</h3>
          </div>

          <div className="flex gap-2">
            <AuctionTypeBadgeComponent type={auction.main?.auc_type} />
            <AuctionStatusBadgeComponent status={auction.trading?.status} />
          </div>
        </div>

        <TradingStatusBadgeComponent status={auction.trading?.status_mobile} />
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-6">
        <AuctionRouteComponent
          loadCity={auction.route?.load?.city}
          unloadCity={auction.route?.unload?.city}
          loadDate={auction.route?.load?.date}
          unloadDate={auction.route?.unload?.date}
        />

        <AuctionCargoComponent auction={auction} />

        <AuctionPriceComponent
          currentPrice={auction.trading?.price?.current}
          pricePerKm={auction.main?.price_per_km}
          currency="₽"
        />
      </CardContent>

      <CardFooter>
        <AuctionActionButtonComponent auction={auction} />
      </CardFooter>
    </Card>
  );
}
