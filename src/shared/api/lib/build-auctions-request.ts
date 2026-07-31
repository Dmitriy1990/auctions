import type { AuctionFilters } from '@/features/filters/model';
import type { AuctionListRequest, AuctionListRequestAucTypeItem } from '@/shared/api/model';
import { auctionStatusToNumber } from '@/shared/lib/auction-status';

export function buildAuctionsRequest(filters: AuctionFilters): AuctionListRequest {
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
