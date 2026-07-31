import { ToggleFilterComponent } from './ToggleFilter.component';

interface Props {
  value: boolean;
  onChange: (value: boolean) => void;
}

export function BidderFilterComponent({ value, onChange }: Props) {
  return <ToggleFilterComponent label="Только мои" checked={value} onChange={onChange} />;
}
