interface Props {
  rank?: number | null;
}

export function BetRankComponent({ rank }: Props) {
  return <span className="font-medium">{rank ? `#${rank}` : '—'}</span>;
}
