import { http, HttpResponse, delay } from 'msw';
import {
  formatBetListResponse,
  getAuctionByUuid,
  getBetsFor,
  getListItems,
  omitAuctionUuid,
  updateAuctionBet,
} from './store/auctions.store';
import type {
  AuctionListRequest,
  SetBetRequest,
  ValidationFailedResponse,
} from '@/shared/api/model';
import { matchesAuctionStatus } from '@/shared/lib/auction-status';

const listAuctionsHandler = http.post(
  '*/api/v1/auctions/list',
  async ({ request }) => {
    await delay(400 + Math.random() * 600);
    const body = (await request.json()) as Partial<AuctionListRequest>;

    let items = [...getListItems()];

    if (body.cargo_num) {
      const needle = body.cargo_num.toLowerCase();
      items = items.filter(
        (it) => (it.main?.cargo_num ?? '').toLowerCase().includes(needle),
      );
    }

    if (body.status && Array.isArray(body.status) && body.status.length) {
      items = items.filter((it) =>
        body.status!.some(
          (s) => String(s) === String(it.trading?.status_mobile ?? it.trading?.status),
        ),
      );
    }

    if (body.statuses && Array.isArray(body.statuses) && body.statuses.length) {
      items = items.filter((it) => matchesAuctionStatus(it.trading?.status, body.statuses!));
    }

    if (body.auc_type && Array.isArray(body.auc_type) && body.auc_type.length) {
      items = items.filter(
        (it) =>
          it.main?.auc_type != null &&
          body.auc_type!.some((aucType) => aucType === it.main?.auc_type),
      );
    }

    if (body.load_city) {
      items = items.filter((it) =>
        (it.route?.load?.city ?? '').toLowerCase().includes(body.load_city!.toLowerCase()),
      );
    }

    if (body.unload_city) {
      items = items.filter((it) =>
        (it.route?.unload?.city ?? '')
          .toLowerCase()
          .includes(body.unload_city!.toLowerCase()),
      );
    }

    if (body.load_date_from) {
      const from = new Date(body.load_date_from).getTime();
      items = items.filter((it) => {
        const d = it.route?.load?.date;
        return d ? new Date(d).getTime() >= from : false;
      });
    }

    if (body.load_date_to) {
      const to = new Date(body.load_date_to).getTime();
      items = items.filter((it) => {
        const d = it.route?.load?.date;
        return d ? new Date(d).getTime() <= to : false;
      });
    }

    if (body.is_available) {
      items = items.filter((it) => !!it.trading?.can_set_bet);
    }

    if (body.is_bidder) {
      items = items.filter((it) => !!it.trading?.your?.bet);
    }

    const requestBody = body as Partial<AuctionListRequest> & {
      price_from?: number;
      price_to?: number;
      load_city_id?: number;
      pageSize?: number;
    };

    if (requestBody.current_price_from != null) {
      items = items.filter(
        (it) => Number(it.trading?.price?.current ?? 0) >= Number(requestBody.current_price_from),
      );
    }

    if (requestBody.current_price_to != null) {
      items = items.filter(
        (it) => Number(it.trading?.price?.current ?? 0) <= Number(requestBody.current_price_to),
      );
    }

    if (requestBody.price_from != null) {
      items = items.filter(
        (it) => Number(it.trading?.price?.current ?? 0) >= Number(requestBody.price_from),
      );
    }

    if (requestBody.price_to != null) {
      items = items.filter(
        (it) => Number(it.trading?.price?.current ?? 0) <= Number(requestBody.price_to),
      );
    }

    if (requestBody.load_city_id != null) {
      items = items.filter((it) => !!it.route?.load?.city);
    }

    const total = items.length;
    const page = Math.max(1, Number(requestBody.page) || 1);
    const perPage = Math.max(
      1,
      Number(requestBody.per_page) || Number(requestBody.pageSize) || 12,
    );
    const start = (page - 1) * perPage;
    const paged = items.slice(start, start + perPage);

    return HttpResponse.json({
      data: paged,
      meta: {
        total,
        current_page: page,
        per_page: perPage,
        last_page: Math.max(1, Math.ceil(total / perPage)),
      },
    });
  },
);

const getAuctionHandler = http.get(
  '*/api/v1/auctions/:auctionUuid',
  async ({ params }) => {
    await delay(300 + Math.random() * 500);
    const { auctionUuid } = params as { auctionUuid: string };
    const detail = getAuctionByUuid(auctionUuid);
    if (!detail) {
      return HttpResponse.json(
        { code: 'not_found', title: 'Not Found', message: 'Аукцион не найден' },
        { status: 404 },
      );
    }
    return HttpResponse.json(detail);
  },
);

const listBetsHandler = http.get(
  '*/api/v1/auctions/:auctionUuid/bets',
  async ({ params }) => {
    await delay(200 + Math.random() * 400);
    const { auctionUuid } = params as { auctionUuid: string };
    const detail = getAuctionByUuid(auctionUuid);
    if (!detail) {
      return HttpResponse.json(
        { code: 'not_found', title: 'Not Found', message: 'Аукцион не найден' },
        { status: 404 },
      );
    }

    if (detail.trading?.hide_bets_history) {
      const myBets = getBetsFor(auctionUuid).filter((b) => b.subscriber_id === 99999);
      const myBetsDto = omitAuctionUuid(myBets);
      return HttpResponse.json({
        bets: myBetsDto,
        count: myBetsDto.length,
        active_count: myBetsDto.filter((b) => !b.is_rejected && !b.cancel_reason).length,
        count_uniq_transporters: 0,
        hidden_history: true,
      });
    }

    return HttpResponse.json(formatBetListResponse(auctionUuid));
  },
);

const setBetHandler = http.post(
  '*/api/v1/auctions/:auctionUuid/bets',
  async ({ params, request }) => {
    await delay(400 + Math.random() * 500);
    const { auctionUuid } = params as { auctionUuid: string };
    const detail = getAuctionByUuid(auctionUuid);
    if (!detail) {
      return HttpResponse.json(
        { code: 'not_found', title: 'Not Found', message: 'Аукцион не найден' },
        { status: 404 },
      );
    }

    if (!detail.trading?.can_set_bet) {
      return HttpResponse.json(
        {
          code: 'forbidden',
          title: 'Forbidden',
          message: 'Установка ставки недоступна',
        },
        { status: 403 },
      );
    }

    const body = (await request.json()) as SetBetRequest;
    const price = Number(body?.price);
    const min = Number(detail.trading?.price?.min ?? 0);
    const max = Number(detail.trading?.price?.max ?? Infinity);
    const step = Number(detail.trading?.price?.step ?? 1);
    const start = Number(detail.trading?.price?.start ?? 0);

    const errors: ValidationFailedResponse['errors'] = [];

    if (!price || price <= 0) {
      errors.push({
        field: 'price',
        code: 'required',
        message: 'Цена обязательна',
      });
    }
    if (price < min) {
      errors.push({
        field: 'price',
        code: 'min',
        message: `Минимальная цена ${min}`,
      });
    }
    if (price > max) {
      errors.push({
        field: 'price',
        code: 'max',
        message: `Максимальная цена ${max}`,
      });
    }
    if (step > 0 && start && (price - start) % step !== 0) {
      errors.push({
        field: 'price',
        code: 'step',
        message: `Шаг ставки ${step}`,
      });
    }

    if (errors.length) {
      return HttpResponse.json(
        {
          code: 'validation_failed',
          title: 'Validation Failed',
          message: 'Ошибка валидации',
          trace_id: 'mock-trace-' + Date.now(),
          errors,
        },
        { status: 422 },
      );
    }

    updateAuctionBet(auctionUuid, price);
    return new HttpResponse(null, { status: 200 });
  },
);

export const handlers = [
  listAuctionsHandler,
  getAuctionHandler,
  listBetsHandler,
  setBetHandler,
];
