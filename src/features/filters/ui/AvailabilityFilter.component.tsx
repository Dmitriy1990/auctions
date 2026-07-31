import { ToggleFilterComponent } from './ToggleFilter.component';

interface Props {
  value: boolean;
  onChange: (value: boolean) => void;
}

export function AvailabilityFilterComponent({ value, onChange }: Props) {
  return <ToggleFilterComponent label="Доступные" checked={value} onChange={onChange} />;
}
