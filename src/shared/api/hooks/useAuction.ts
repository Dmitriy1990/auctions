import { useGetAuction } from '@/shared/api/generated/auctions/auctions';

export function useAuction(auctionUuid?: string) {
  return useGetAuction(auctionUuid ?? '', {
    query: {
      enabled: !!auctionUuid,
      queryKey: ['auction', auctionUuid],
    },
  });
}
