import { createFileRoute } from '@tanstack/react-router';
import { AuctionBetPageComponent } from '@/pages/auction-bet';

export const Route = createFileRoute('/auction/$auctionUuid/bet')({
  component: AuctionBetPageComponent,
});
