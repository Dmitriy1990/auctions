import { useQuery } from '@tanstack/react-query';

import { listAuctions } from '@/shared/api/generated/auctions/auctions';
import type { AuctionFilters } from '@/features/filters/model';
import { buildAuctionsRequest } from '@/shared/api/lib/build-auctions-request';

export function useAuctions(filters: AuctionFilters) {
  return useQuery({
    queryKey: ['auctions', filters],
    queryFn: async () => {
      const response = await listAuctions(buildAuctionsRequest(filters));

      return {
        items: response.data ?? [],
        total: response.meta?.total ?? response.data?.length ?? 0,
      };
    },
  });
}
