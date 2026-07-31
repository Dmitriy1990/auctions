import { Input } from '@/shared/ui';

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export function CargoNumberFilterComponent({ value, onChange }: Props) {
  return (
    <Input
      placeholder="Номер заявки"
      value={value}
      onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
    />
  );
}
