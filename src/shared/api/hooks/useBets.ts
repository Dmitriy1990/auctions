import { useQuery } from '@tanstack/react-query';

import { listBets } from '@/shared/api/generated/auctions/auctions';
import type { BetItem } from '@/shared/api/model';

export type BetsQueryData = BetItem[] & {
  count_uniq_transporters?: number;
  active_count?: number;
  count?: number;
  hidden_history?: boolean;
};

export function useBets(auctionUuid?: string) {
  return useQuery({
    queryKey: ['bets', auctionUuid],
    enabled: !!auctionUuid,
    queryFn: async (): Promise<BetsQueryData> => {
      const response = await listBets(auctionUuid!);
      const bets = (response.bets ?? []) as BetsQueryData;
      const extended = response as typeof response & {
        count_uniq_transporters?: number;
        active_count?: number;
        count?: number;
        hidden_history?: boolean;
      };

      bets.count_uniq_transporters = extended.count_uniq_transporters;
      bets.active_count = extended.active_count;
      bets.count = extended.count;
      bets.hidden_history = extended.hidden_history;

      return bets;
    },
  });
}
