import { createFileRoute } from '@tanstack/react-router';
import { AuctionsPageComponent } from '@/pages/auctions';

export const Route = createFileRoute('/')({
  component: AuctionsPageComponent,
});
