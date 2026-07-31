import { createFileRoute } from '@tanstack/react-router';
import { AuctionPageComponent } from '@/pages/auction';

export const Route = createFileRoute('/auction/$auctionUuid')({
  component: AuctionPageComponent,
});
