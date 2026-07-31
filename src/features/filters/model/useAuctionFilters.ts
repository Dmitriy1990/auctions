import { useMemo } from 'react';
import { useNavigate, useSearch } from '@tanstack/react-router';

import { auctionFiltersSchema } from './filters.schema';

import type { AuctionFilters } from './filters.types';

export function useAuctionFilters() {
  const navigate = useNavigate();
  type NavigateOptions = Parameters<typeof navigate>[0];

  const search = useSearch({
    strict: false,
  });

  const filters = useMemo<AuctionFilters>(() => {
    return auctionFiltersSchema.parse(search);
  }, [search]);

  const setFilters = (values: Partial<AuctionFilters>) => {
    void navigate({
      search: (prev: Record<string, unknown>) => {
        const parsed = auctionFiltersSchema.parse(prev);
        return {
          ...parsed,
          ...values,
          page: 1,
        };
      },
      replace: true,
    } as NavigateOptions);
  };

  const setPage = (page: number) => {
    void navigate({
      search: (prev: Record<string, unknown>) => {
        const parsed = auctionFiltersSchema.parse(prev);
        return {
          ...parsed,
          page,
        };
      },
      replace: true,
    } as NavigateOptions);
  };

  return {
    filters,
    setFilters,
    setPage,
  };
}
