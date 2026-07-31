import { Badge } from '@/shared/ui';

interface Props {
  winner?: boolean;
  cancelled?: boolean;
}

export function BetStatusBadgeComponent({ winner, cancelled }: Props) {
  if (winner) {
    return <Badge className="bg-green-100 text-green-800">Победитель</Badge>;
  }

  if (cancelled) {
    return <Badge variant="destructive">Отменена</Badge>;
  }

  return <Badge variant="outline">Активна</Badge>;
}
