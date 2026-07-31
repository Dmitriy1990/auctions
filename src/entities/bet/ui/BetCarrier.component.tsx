interface Props {
  name?: string | null;
}

export function BetCarrierComponent({ name }: Props) {
  return <span className="font-medium">{name ?? 'Неизвестный перевозчик'}</span>;
}
