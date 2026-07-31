import { AuctionStatus } from '@/shared/api/model';

export const auctionStatusToNumber: Record<string, number> = {
  [AuctionStatus.Planning]: 1,
  [AuctionStatus.Auction]: 2,
  [AuctionStatus.DeterminateWinner]: 3,
  [AuctionStatus.WaitDeal]: 4,
  [AuctionStatus.InProgress]: 5,
  [AuctionStatus.Finished]: 6,
  [AuctionStatus.Stopped]: 7,
  [AuctionStatus.Canceled]: 8,
  [AuctionStatus.Unknown]: 0,
};

export const auctionStatusFromNumber: Record<number, string> = Object.fromEntries(
  Object.entries(auctionStatusToNumber).map(([key, value]) => [value, key]),
);

export function matchesAuctionStatus(
  status: string | number | undefined,
  selected: Array<string | number>,
): boolean {
  if (status == null) return false;

  const statusName = String(status);
  const statusNumber = auctionStatusToNumber[statusName] ?? Number(status);

  return selected.some((item) => {
    const selectedName = String(item);
    const selectedNumber = Number(item);

    return (
      selectedName === statusName ||
      (!Number.isNaN(selectedNumber) && selectedNumber === statusNumber) ||
      auctionStatusFromNumber[selectedNumber] === statusName
    );
  });
}
