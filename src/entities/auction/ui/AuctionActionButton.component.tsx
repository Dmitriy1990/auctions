import { Button, buttonVariants } from '@/shared/ui';
import { Link } from '@tanstack/react-router';
import type { AuctionListItem } from '@/shared/api/model/auctionListItem';

interface Props {
  auction: AuctionListItem;
}

export function AuctionActionButtonComponent({ auction }: Props) {
  const trading = auction.trading;
  const auctionUuid = auction.main?.order_uid ?? String(auction.main?.id ?? '');
  const hasMyBet = !!trading?.your?.bet;

  if (!trading?.can_set_bet) {
    return (
      <Button isDisabled className="w-full">
        Торги недоступны
      </Button>
    );
  }

  if (hasMyBet) {
    return (
      <Link
        to="/auction/$auctionUuid/bet"
        params={{ auctionUuid }}
        className={buttonVariants({ className: 'w-full' })}>
        Изменить ставку
      </Link>
    );
  }

  return (
    <Link
      to="/auction/$auctionUuid/bet"
      params={{ auctionUuid }}
      className={buttonVariants({ className: 'w-full' })}>
      Сделать ставку
    </Link>
  );
}
