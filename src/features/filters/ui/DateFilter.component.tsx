import { Input } from '@/shared/ui/input';

interface Props {
  dateFrom?: string;
  dateTo?: string;
  onChange: (field: 'load_date_from' | 'load_date_to', value: string) => void;
}

export function DateFilterComponent({ dateFrom, dateTo, onChange }: Props) {
  return (
    <div className="grid grid-cols-2 gap-2">
      <Input
        type="date"
        value={dateFrom ?? ''}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('load_date_from', e.target.value)}
      />

      <Input
        type="date"
        value={dateTo ?? ''}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => onChange('load_date_to', e.target.value)}
      />
    </div>
  );
}
