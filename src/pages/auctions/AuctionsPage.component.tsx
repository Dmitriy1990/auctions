import { useEffect } from 'react';
import { observer } from 'mobx-react-lite';

import { AuctionFiltersComponent } from '@/features/filters';
import { AuctionListWidgetComponent } from '@/widgets/auction-list';
import { useAuctionFilters } from '@/features/filters/model';
import { useAuctionsStore } from '@/app/providers/StoreProvider';

export const AuctionsPageComponent = observer(() => {
  const auctionsStore = useAuctionsStore();
  const { filters, setFilters, setPage } = useAuctionFilters();
  const filtersKey = JSON.stringify(filters);

  useEffect(() => {
    void auctionsStore.loadList(filters);
    // filters сериализованы в filtersKey — так избегаем лишних запросов при новой ссылке объекта
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auctionsStore, filtersKey]);

  return (
    <main className="container mx-auto flex flex-col gap-6 py-6">
      <header className="space-y-1">
        <h1 className="text-3xl font-bold">Грузовые аукционы</h1>

        <p className="text-muted-foreground">Поиск и участие в аукционах перевозок</p>
      </header>

      <AuctionFiltersComponent key={filtersKey} filters={filters} onApply={setFilters} />

      <AuctionListWidgetComponent
        auctions={auctionsStore.items}
        total={auctionsStore.total}
        page={filters.page}
        pageSize={filters.pageSize}
        loading={auctionsStore.listLoading}
        error={auctionsStore.listError}
        onPageChange={setPage}
        onRetry={() => auctionsStore.loadList(filters)}
      />
    </main>
  );
});
