export type BetStatus = 'active' | 'winner' | 'cancelled';

export interface BetModel {
  id: string;
  carrier: string;
  price: number;
  vatIncluded: boolean;
  rank: number | null;
  winner: boolean;
  cancelled: boolean;
  cancelReason: string | null;
}

export interface BetFilters {
  showCancelled?: boolean;
}
