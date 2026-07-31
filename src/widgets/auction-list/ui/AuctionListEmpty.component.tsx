export function AuctionListEmptyComponent() {
  return (
    <div className="rounded-xl border p-10 text-center">
      <h2 className="text-lg font-semibold">Аукционы не найдены</h2>

      <p className="text-muted-foreground mt-2">Попробуйте изменить параметры поиска.</p>
    </div>
  );
}
