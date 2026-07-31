import { Button } from '@/shared/ui';

interface Props {
  loading?: boolean;
}

export function SubmitBetButtonComponent({ loading }: Props) {
  return (
    <Button type="submit" isDisabled={loading} className="w-full">
      {loading ? 'Отправка...' : 'Сделать ставку'}
    </Button>
  );
}
