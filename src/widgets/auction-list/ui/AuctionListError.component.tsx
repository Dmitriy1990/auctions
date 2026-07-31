import { Button } from '@/shared/ui';

interface Props {
  onRetry?: () => void;
}

export function AuctionListErrorComponent({ onRetry }: Props) {
  return (
    <div className="rounded-xl border p-10 text-center">
      <h2 className="text-lg font-semibold">Ошибка загрузки</h2>

      <p className="mt-2 text-muted-foreground">Не удалось получить список аукционов.</p>

      <Button className="mt-4" onClick={onRetry}>
        Повторить
      </Button>
    </div>
  );
}
