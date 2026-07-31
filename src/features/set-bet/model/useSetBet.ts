import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import type { AxiosError } from 'axios';

import type { ValidationFailedResponse } from '@/shared/api/model';
import { setBet } from '@/shared/api/generated/auctions/auctions';
import { rootStore } from '@/app/providers/rootStore';

export interface SetBetError {
  validation?: ValidationFailedResponse;
}

export function useSetBet(auctionUuid: string) {
  return useMutation<void, AxiosError<ValidationFailedResponse>, number, unknown>({
    mutationFn: (price: number) =>
      setBet(auctionUuid, {
        price,
      }),

    onSuccess: async () => {
      await rootStore.auctions.refreshAfterBet(auctionUuid);

      toast.success('Ставка успешно установлена', {
        description: 'Данные обновлены: текущая цена, список ставок и моё место',
      });
    },

    onError: (err) => {
      const resp = err?.response?.data;
      if (resp && resp.code === 'validation_failed') {
        const fieldMsgs = (resp.errors ?? [])
          .map((e) => `${e.field}: ${e.message}`)
          .join('; ');
        toast.error('Ошибка валидации ставки', {
          description: fieldMsgs || resp.message || 'Проверьте введённые данные',
          duration: 6000,
        });
        return;
      }

      if (err?.response?.status === 403) {
        toast.error('Установка ставки недоступна', {
          description: resp?.message || 'Попробуйте позже',
        });
        return;
      }

      toast.error('Не удалось установить ставку', {
        description: err?.message || 'Проверьте соединение',
      });
    },
  });
}
