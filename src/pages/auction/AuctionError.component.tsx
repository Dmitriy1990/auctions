import { Button } from '@/shared/ui';

interface Props {
  onRetry?: () => void;
}

export function AuctionErrorComponent({ onRetry }: Props) {
  return (
    <div className="rounded-xl border p-10 text-center">
      <h2 className="text-xl font-semibold">Не удалось загрузить аукцион</h2>

      <p className="mt-2 text-muted-foreground">Попробуйте обновить страницу.</p>

      <Button className="mt-4" onClick={onRetry}>
        Повторить
      </Button>
    </div>
  );
}
