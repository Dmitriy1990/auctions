import { useEffect } from 'react';
import { observer } from 'mobx-react-lite';
import { Link, useParams } from '@tanstack/react-router';
import { ArrowLeft } from 'lucide-react';

import { useAuctionsStore } from '@/app/providers/StoreProvider';
import { SetBetWidgetComponent } from '@/widgets/set-bet';
import { buttonVariants } from '@/shared/ui';

import { AuctionErrorComponent } from '@/pages/auction/AuctionError.component';
import { AuctionLoadingComponent } from '@/pages/auction/AuctionLoading.component';

export const AuctionBetPageComponent = observer(() => {
  const { auctionUuid } = useParams({
    strict: false,
  });
  const auctionsStore = useAuctionsStore();

  useEffect(() => {
    void auctionsStore.loadDetail(auctionUuid);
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
        to="/auction/$auctionUuid"
        params={{ auctionUuid: auctionUuid! }}
        className={`inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors ${buttonVariants({ variant: 'link', size: 'sm' })} p-0 h-auto`}>
        <ArrowLeft className="h-4 w-4" />
        К аукциону
      </Link>

      <header className="space-y-1">
        <h1 className="text-2xl font-bold">Ставка по заявке № {auction.main?.cargo_num ?? '—'}</h1>
        <p className="text-muted-foreground">Укажите цену и подтвердите участие</p>
      </header>

      <SetBetWidgetComponent auction={auction} />
    </main>
  );
});
