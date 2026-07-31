import { AuctionCardComponent } from '@/entities/auction';

import { AuctionListComponent } from './AuctionList.component';
import { AuctionListEmptyComponent } from './AuctionListEmpty.component';
import { AuctionListErrorComponent } from './AuctionListError.component';
import { AuctionListSkeletonComponent } from './AuctionListSkeleton.component';
import { AuctionPaginationComponent } from './AuctionPagination.component';

import type { AuctionListItem } from '@/shared/api/model';

interface Props {
  auctions: AuctionListItem[];
  loading?: boolean;
  error?: unknown;

  page: number;
  pageSize: number;
  total: number;

  onPageChange(page: number): void;

  onRetry?(): void;
}

export function AuctionListWidgetComponent({
  auctions,
  loading,
  error,
  page,
  pageSize,
  total,
  onRetry,
  onPageChange,
}: Props) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  if (loading) {
    return <AuctionListSkeletonComponent />;
  }

  if (error) {
    return <AuctionListErrorComponent onRetry={onRetry} />;
  }

  if (!auctions.length) {
    return <AuctionListEmptyComponent />;
  }

  return (
    <>
      <AuctionListComponent>
        {auctions.map((auction: AuctionListItem, index: number) => (
          <AuctionCardComponent
            key={auction.main?.order_uid ?? auction.main?.id ?? index}
            auction={auction}
          />
        ))}
      </AuctionListComponent>

      <AuctionPaginationComponent page={page} totalPages={totalPages} onChange={onPageChange} />
    </>
  );
}
