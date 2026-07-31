import { BetCarrierComponent } from './BetCarrier.component';
import { BetPriceComponent } from './BetPrice.component';
import { BetRankComponent } from './BetRank.component';
import { BetStatusBadgeComponent } from './BetStatusBadge.component';

interface BetRowProps {
  carrier?: string | null;
  price?: number | null;
  priceNoVat?: number | null;
  vatIncluded?: boolean | null;
  rank?: number | null;
  winner?: boolean;
  cancelled?: boolean;
  cancelReason?: string | null;
}

export function BetRowComponent({
  carrier,
  price,
  priceNoVat,
  vatIncluded,
  rank,
  winner,
  cancelled,
  cancelReason,
}: BetRowProps) {
  return (
    <tr className="border-b last:border-0">
      <td className="p-4 align-top">
        <BetCarrierComponent name={carrier} />
      </td>

      <td className="p-4 align-top">
        <BetPriceComponent
          price={price}
          priceNoVat={priceNoVat}
          vatIncluded={vatIncluded}
        />
      </td>

      <td className="p-4 align-top">
        <BetRankComponent rank={rank} />
      </td>

      <td className="p-4 align-top">
        <BetStatusBadgeComponent winner={winner} cancelled={cancelled} />
      </td>

      <td className="p-4 align-top text-sm text-muted-foreground">
        {cancelReason || '—'}
      </td>
    </tr>
  );
}
