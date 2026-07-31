import { useEffect } from 'react';
import { observer } from 'mobx-react-lite';

import { useParams, Link } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';

import { useAuctionsStore } from '@/app/providers/StoreProvider';
import { AuctionErrorComponent } from './AuctionError.component';
import { AuctionLoadingComponent } from './AuctionLoading.component';

import {
  AuctionDetailsWidgetComponent,
  AuctionPaymentWidgetComponent,
  AuctionTradingWidgetComponent,
} from '@/widgets/auction-details';
import { AuctionOrganizerWidgetComponent } from '@/widgets/auction-organizer';
import { AuctionFullRouteWidgetComponent } from '@/widgets/auction-full-route';
import { AuctionTruckingWidgetComponent } from '@/widgets/auction-trucking';
import { BetsTableWidgetComponent } from '@/widgets/bets-table';
import { SetBetWidgetComponent } from '@/widgets/set-bet';
import { buttonVariants } from '@/shared/ui';

export const AuctionPageComponent = observer(() => {
  const { auctionUuid } = useParams({
    strict: false,
  });
  const auctionsStore = useAuctionsStore();

  useEffect(() => {
    void auctionsStore.loadDetail(auctionUuid);
    void auctionsStore.loadBets(auctionUuid);
  }, [auctionsStore, auctionUuid]);

  if (auctionsStore.detailLoading && !auctionsStore.detail) {
    return <AuctionLoadingComponent />;
  }

  if (auctionsStore.detailError || !auctionsStore.detail) {
    return (
      <AuctionErrorComponent onRetry={() => auctionsStore.loadDetail(auctionUuid)} />
    );
  }

  const auction = auctionsStore.detail;

  return (
    <main className="container mx-auto space-y-6 py-6">
      <Link
        to="/"
        className={`inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors ${buttonVariants({ variant: 'link', size: 'sm' })} p-0 h-auto`}>
        <ArrowLeft className="h-4 w-4" />
        К списку аукционов
      </Link>

      <AuctionDetailsWidgetComponent auction={auction} />

      <div className="grid gap-6 md:grid-cols-2">
        <AuctionOrganizerWidgetComponent auction={auction} />
        <AuctionPaymentWidgetComponent auction={auction} />
      </div>

      <AuctionFullRouteWidgetComponent auction={auction} />

      <AuctionTruckingWidgetComponent auction={auction} />

      <AuctionTradingWidgetComponent auction={auction} />

      <BetsTableWidgetComponent
        bets={auctionsStore.bets}
        hideHistory={!!auction.trading?.hide_bets_history}
        uniqTransporters={auctionsStore.betsMeta.count_uniq_transporters}
        activeCount={auctionsStore.betsMeta.active_count}
        totalCount={auctionsStore.betsMeta.count}
      />

      {auction.trading?.can_set_bet && <SetBetWidgetComponent auction={auction} />}
    </main>
  );
});
