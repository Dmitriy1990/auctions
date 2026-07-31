import { ArrowRight, MapPin } from 'lucide-react';

interface AuctionRouteProps {
  loadCity?: string | null;
  unloadCity?: string | null;
  loadDate?: string | null;
  unloadDate?: string | null;
}

const formatDate = (date?: string | null) => {
  if (!date) return '—';

  return new Intl.DateTimeFormat('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date(date));
};

export function AuctionRouteComponent({
  loadCity,
  unloadCity,
  loadDate,
  unloadDate,
}: AuctionRouteProps) {
  return (
    <section className="space-y-3">
      <h4 className="text-sm font-medium text-muted-foreground">Маршрут</h4>

      <div className="rounded-lg border p-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex min-w-0 flex-1 items-start gap-2">
            <MapPin className="mt-0.5 h-4 w-4 text-green-600" />

            <div className="min-w-0">
              <p className="font-medium truncate">{loadCity ?? 'Не указано'}</p>

              <p className="text-xs text-muted-foreground">Погрузка: {formatDate(loadDate)}</p>
            </div>
          </div>

          <ArrowRight className="h-5 w-5 shrink-0 text-muted-foreground" />

          <div className="flex min-w-0 flex-1 items-start justify-end gap-2">
            <div className="min-w-0 text-right">
              <p className="font-medium truncate">{unloadCity ?? 'Не указано'}</p>

              <p className="text-xs text-muted-foreground">Выгрузка: {formatDate(unloadDate)}</p>
            </div>

            <MapPin className="mt-0.5 h-4 w-4 text-red-600" />
          </div>
        </div>
      </div>
    </section>
  );
}
