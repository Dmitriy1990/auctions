import { Button } from '@/shared/ui';

interface Props {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export function AuctionPaginationComponent({ page, totalPages, onChange }: Props) {
  return (
    <div className="flex items-center justify-center gap-2">
      <Button variant="outline" isDisabled={page === 1} onClick={() => onChange(page - 1)}>
        Назад
      </Button>

      <span>
        {page} / {totalPages}
      </span>

      <Button variant="outline" isDisabled={page >= totalPages} onClick={() => onChange(page + 1)}>
        Далее
      </Button>
    </div>
  );
}
