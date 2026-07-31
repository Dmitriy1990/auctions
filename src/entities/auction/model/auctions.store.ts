import { makeAutoObservable, runInAction } from 'mobx';

import { listAuctions, getAuction, listBets } from '@/shared/api/generated/auctions/auctions';
import type { AuctionFilters } from '@/features/filters/model';
import type {
  AuctionListItem,
  AuctionListRequest,
  AuctionListRequestAucTypeItem,
  AuctionShowResponse,
  BetItem,
} from '@/shared/api/model';
import { auctionStatusToNumber } from '@/shared/lib/auction-status';

export type BetsMeta = {
  count_uniq_transporters?: number;
  active_count?: number;
  count?: number;
  hidden_history?: boolean;
};

function toListRequest(filters: AuctionFilters): AuctionListRequest {
  const statuses = filters.statuses
    .map((status) => {
      if (status in auctionStatusToNumber) return auctionStatusToNumber[status];
      const asNumber = Number(status);
      return Number.isNaN(asNumber) ? undefined : asNumber;
    })
    .filter((value): value is number => value != null);

  return {
    page: filters.page,
    per_page: filters.pageSize,
    cargo_num: filters.cargo_num || undefined,
    statuses: statuses.length ? statuses : undefined,
    auc_type: filters.auc_type
      ? [filters.auc_type as AuctionListRequestAucTypeItem]
      : undefined,
    load_city: filters.load_city || undefined,
    unload_city: filters.unload_city || undefined,
    load_date_from: filters.load_date_from || undefined,
    load_date_to: filters.load_date_to || undefined,
    is_available: filters.is_available ? true : undefined,
    is_bidder: filters.is_bidder ? true : undefined,
    current_price_from: filters.price_from,
    current_price_to: filters.price_to,
  };
}

export class AuctionsStore {
  items: AuctionListItem[] = [];
  total = 0;
  listLoading = false;
  listError: Error | null = null;
  private listRequestId = 0;

  detail: AuctionShowResponse | null = null;
  detailUuid: string | null = null;
  detailLoading = false;
  detailError: Error | null = null;
  private detailRequestId = 0;

  bets: BetItem[] = [];
  betsMeta: BetsMeta = {};
  betsLoading = false;
  betsError: Error | null = null;
  private betsRequestId = 0;

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  async loadList(filters: AuctionFilters) {
    const requestId = ++this.listRequestId;
    this.listLoading = true;
    this.listError = null;

    try {
      const response = await listAuctions(toListRequest(filters));
      if (requestId !== this.listRequestId) return;

      runInAction(() => {
        this.items = response.data ?? [];
        this.total = response.meta?.total ?? response.data?.length ?? 0;
        this.listLoading = false;
      });
    } catch (error) {
      if (requestId !== this.listRequestId) return;

      runInAction(() => {
        this.listError = error instanceof Error ? error : new Error('Failed to load auctions');
        this.listLoading = false;
      });
    }
  }

  async loadDetail(auctionUuid?: string) {
    if (!auctionUuid) {
      runInAction(() => {
        this.detail = null;
        this.detailUuid = null;
        this.detailError = null;
        this.detailLoading = false;
      });
      return;
    }

    const requestId = ++this.detailRequestId;
    this.detailLoading = true;
    this.detailError = null;
    this.detailUuid = auctionUuid;

    try {
      const detail = await getAuction(auctionUuid);
      if (requestId !== this.detailRequestId) return;

      runInAction(() => {
        this.detail = detail;
        this.detailLoading = false;
      });
    } catch (error) {
      if (requestId !== this.detailRequestId) return;

      runInAction(() => {
        this.detail = null;
        this.detailError = error instanceof Error ? error : new Error('Failed to load auction');
        this.detailLoading = false;
      });
    }
  }

  async loadBets(auctionUuid?: string) {
    if (!auctionUuid) {
      runInAction(() => {
        this.bets = [];
        this.betsMeta = {};
        this.betsError = null;
        this.betsLoading = false;
      });
      return;
    }

    const requestId = ++this.betsRequestId;
    this.betsLoading = true;
    this.betsError = null;

    try {
      const response = await listBets(auctionUuid);
      if (requestId !== this.betsRequestId) return;

      const extended = response as typeof response & BetsMeta;

      runInAction(() => {
        this.bets = response.bets ?? [];
        this.betsMeta = {
          count_uniq_transporters: extended.count_uniq_transporters,
          active_count: extended.active_count,
          count: extended.count,
          hidden_history: extended.hidden_history,
        };
        this.betsLoading = false;
      });
    } catch (error) {
      if (requestId !== this.betsRequestId) return;

      runInAction(() => {
        this.betsError = error instanceof Error ? error : new Error('Failed to load bets');
        this.betsLoading = false;
      });
    }
  }

  async refreshAfterBet(auctionUuid: string, filters?: AuctionFilters) {
    await Promise.all([
      this.loadDetail(auctionUuid),
      this.loadBets(auctionUuid),
      filters ? this.loadList(filters) : Promise.resolve(),
    ]);
  }
}
