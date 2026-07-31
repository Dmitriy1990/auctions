import type { ReactNode } from 'react';

interface Props {
  children: ReactNode;
}

export function AuctionListComponent({ children }: Props) {
  return <div className="grid gap-4 sm:grid-cols-1 md:grid-cols-2">{children}</div>;
}
