import type {
  AuctionListItem,
  AuctionShowResponse,
  BetItem,
  BetListResponse,
} from '@/shared/api/model';
import {
  AuctionListItemTradingStatusMobile,
  AuctionStatus,
  AuctionType,
  OperationType,
  PaymentDelayType,
  TradingStatus,
} from '@/shared/api/model';

type StoreBet = BetItem & { auction_uuid: string };

type StoreAuction = {
  list: AuctionListItem;
  detail: AuctionShowResponse;
};

const MY_SUBSCRIBER_ID = 99999;
const SEED_COUNT = 24;

const now = Date.now();
const iso = (offsetMs: number) => new Date(now + offsetMs).toISOString();

/** Примеры из openapi.auctions.v0.json + вариации для реалистичного списка. */
const CARGO_NAMES = [
  'Мороженое',
  'Стройматериалы',
  'Продукты',
  'Металлопрокат',
  'Бытовая техника',
  'Автозапчасти',
  'Упаковка',
  'Химия',
];

const BODY_TYPES = ['тентованный', 'рефрижератор', 'бортовой', 'изотермический'];

const ORGANIZERS = [
  { name: 'ЛИМ', inn: '7703769184', kpp: '770301001' },
  { name: 'ООО Логистик', inn: '7701234567', kpp: '770101001' },
  { name: 'АО ТрансСервис', inn: '7809876543', kpp: '780101001' },
  { name: 'ООО Перевозчик', inn: '9616244307', kpp: '770301001' },
];

const ROUTES = [
  { load: 'Пермь', unload: 'Москва', address: 'Транспортная 9' },
  { load: 'Москва', unload: 'Казань', address: 'ул. Складская, 1' },
  { load: 'Санкт-Петербург', unload: 'Нижний Новгород', address: 'пр. Промышленный, 10' },
  { load: 'Екатеринбург', unload: 'Челябинск', address: 'ул. Заводская, 5' },
  { load: 'Новосибирск', unload: 'Краснодар', address: 'ул. Логистическая, 12' },
  { load: 'Самара', unload: 'Ростов-на-Дону', address: 'ул. Портовая, 3' },
];

const AUC_TYPES = [
  AuctionType.Down,
  AuctionType.Up,
  AuctionType.Request,
  AuctionType.FixPrice,
] as const;

const STATUSES = [
  AuctionStatus.Auction,
  AuctionStatus.Planning,
  AuctionStatus.DeterminateWinner,
  AuctionStatus.WaitDeal,
  AuctionStatus.InProgress,
  AuctionStatus.Finished,
  AuctionStatus.Stopped,
  AuctionStatus.Canceled,
] as const;

function padCargoNum(n: number): string {
  return String(1_000_000_000 + n).padStart(11, '0');
}

function createAuction(index: number): StoreAuction {
  const id = index + 1;
  const orderUid =
    index === 0
      ? '3a05d045-0e67-4f85-b20a-de81d18bba7a'
      : `auc-${String(id).padStart(4, '0')}-${String(1000 + id)}`;

  const aucType = AUC_TYPES[index % AUC_TYPES.length];
  const status = STATUSES[index % STATUSES.length];
  const canSetBet = status === AuctionStatus.Auction || status === AuctionStatus.Planning;
  const isBidder = index % 3 === 0;
  const route = ROUTES[index % ROUTES.length];
  const organizer = ORGANIZERS[index % ORGANIZERS.length];
  const cargoName = CARGO_NAMES[index % CARGO_NAMES.length];
  const bodyType = BODY_TYPES[index % BODY_TYPES.length];

  const startPrice = 80_000 + index * 7_500;
  const currentPrice = Math.max(50_000, startPrice - index * 1_500);
  const step = index % 2 === 0 ? 1000 : 500;
  const available =
    aucType === AuctionType.Down ? currentPrice - step : currentPrice + step;
  const pricePerKm = 35 + (index % 8) * 12;
  const loadOffset = (1 + (index % 5)) * 86_400_000;
  const unloadOffset = loadOffset + (1 + (index % 3)) * 86_400_000;
  const statusMobile = isBidder
    ? index % 2 === 0
      ? AuctionListItemTradingStatusMobile.Leading
      : AuctionListItemTradingStatusMobile.Losing
    : AuctionListItemTradingStatusMobile.NotParticipating;

  const list: AuctionListItem = {
    main: {
      id,
      cargo_num: padCargoNum(1059 + index),
      cargo_date: iso(-id * 3_600_000),
      auc_type: aucType,
      order_uid: orderUid,
      created_at: iso(-id * 86_400_000),
      priority_sort: 0,
      is_assembly: false,
      price_per_km: pricePerKm,
    },
    organizer: {
      subscriber_id: 90 + index,
      organization_id: 300 + index,
      organization_name: organizer.name,
      organization_inn: organizer.inn,
      organization_kpp: organizer.kpp,
      is_hide_organization: false,
    },
    route: {
      load: {
        city: route.load,
        address: route.address,
        date: iso(loadOffset),
        city_gc_id: 50 + index,
        points_count: 1,
      },
      unload: {
        city: route.unload,
        date: iso(unloadOffset),
        city_gc_id: 60 + index,
        points_count: 1,
      },
    },
    cargo: {
      name: cargoName,
      weight: 8 + (index % 12),
      volume: 20 + (index % 15) * 2,
      body_type: bodyType,
      truck_count: 1 + (index % 3),
      is_cargo: true,
      is_international: false,
    },
    trading: {
      status,
      status_mobile: statusMobile,
      start_time: iso(status === AuctionStatus.Planning ? 3_600_000 : -3_600_000),
      stop_time: iso(14_400_000 + index * 3_600_000),
      bid_measurement_type: 'PerRoute',
      can_set_bet: canSetBet,
      allow_counter_bets: true,
      is_bidder: isBidder,
      is_available: canSetBet,
      is_accredited: true,
      is_favorite: index % 5 === 0,
      price: {
        start: startPrice,
        current: currentPrice,
        current_no_vat: priceWithoutVat(currentPrice),
      },
      your: {
        bet: isBidder,
        last_bet: isBidder ? currentPrice + (aucType === AuctionType.Down ? step : -step) : null,
      },
    },
    payment: {
      form: 'Безналичная с НДС',
      currency_code: '643',
    },
  };

  const detail: AuctionShowResponse = {
    main: {
      id,
      cargo_num: list.main?.cargo_num,
      cargo_date: list.main?.cargo_date,
      order_uid: orderUid,
      auc_type: aucType,
      created_at: list.main?.created_at,
    },
    organizer: {
      subscriber_id: list.organizer?.subscriber_id,
      organization_id: list.organizer?.organization_id,
      organization_name: organizer.name,
      organization_inn: organizer.inn,
      organization_kpp: organizer.kpp,
    },
    contacts:
      index % 4 === 0
        ? []
        : [
            {
              name: 'Иван Петров',
              phone: '+7 999 111-22-33',
              work_phone: '+7 495 111-22-33',
            },
          ],
    cargo: {
      price: String(currentPrice),
      currency: 643,
      is_international: false,
      distance: 400 + index * 35,
      truck_count: list.cargo?.truck_count,
      body_type: bodyType,
      temp_from: bodyType.includes('реф') ? 2 : null,
      temp_to: bodyType.includes('реф') ? 6 : null,
      car: {
        type: 'Тягач',
        weight: 20,
        volume: 82,
        width: 2.4,
        length: 13.6,
        height: 2.7,
      },
    },
    trading: {
      status,
      status_mobile: statusMobile as TradingStatus,
      start_time: list.trading?.start_time,
      stop_time: list.trading?.stop_time,
      bid_measurement_type: 'PerRoute',
      can_set_bet: canSetBet,
      allow_counter_bets: true,
      hide_bets_history: index % 7 === 0,
      is_bidder: isBidder,
      is_favorite: index % 5 === 0,
      price: {
        start: startPrice,
        start_no_vat: priceWithoutVat(startPrice),
        current: currentPrice,
        current_no_vat: priceWithoutVat(currentPrice),
        available,
        available_no_vat: priceWithoutVat(available),
        min: Math.max(40_000, currentPrice - 40_000),
        max: startPrice + 20_000,
        step,
        step_no_vat: priceWithoutVat(step),
        price_per_km: pricePerKm,
      },
      your: {
        bet: isBidder,
        last_bet: list.trading?.your?.last_bet,
        last_bet_with_vat: list.trading?.your?.last_bet,
      },
      settings: {
        coefficient: step,
        prolong_after_bet: 5,
      },
    },
    payment: {
      form: 'Безналичная с НДС',
      currency_code: '643',
      delay: 14,
      delay_type: PaymentDelayType.CalendarDays,
      prepay: index % 2 === 0 ? '0%' : '30%',
      condition_predefined: 'По факту',
    },
    assembly: {
      num: null,
      date: null,
    },
    routes: [
      {
        row_num: 1,
        op_type: OperationType.Loading,
        start_date: iso(loadOffset),
        end_date: iso(loadOffset + 3_600_000),
        location: {
          city_name: route.load,
          city_full_name: `г. ${route.load}`,
          loading_address: route.address,
          city_gc_id: 50 + index,
        },
        cargo: {
          name: cargoName,
          weight: String(list.cargo?.weight ?? 0),
          volume: String(list.cargo?.volume ?? 0),
        },
      },
      {
        row_num: 2,
        op_type: OperationType.Unloading,
        start_date: iso(unloadOffset),
        end_date: iso(unloadOffset + 3_600_000),
        location: {
          city_name: route.unload,
          city_full_name: `г. ${route.unload}`,
          city_gc_id: 60 + index,
        },
      },
    ],
    admitted_organizations: [],
  };

  return { list, detail };
}

function createSeedBets(auctions: StoreAuction[]): Record<string, StoreBet[]> {
  const result: Record<string, StoreBet[]> = {};

  for (const auction of auctions) {
    const uuid = auction.detail.main?.order_uid;
    if (!uuid) continue;

    const current = Number(auction.detail.trading?.price?.current ?? 100_000);
    const isBidder = !!auction.detail.trading?.is_bidder;
    const bets: StoreBet[] = [
      {
        id: (auction.detail.main?.id ?? 1) * 100 + 1,
        auction_uuid: uuid,
        auction_id: auction.detail.main?.id,
        subscriber_id: 10001,
        organization_name: 'ООО Перевозчик',
        contact_name: 'Сергей',
        price_with_vat: current,
        price_no_vat: priceWithoutVat(current),
        place: 1,
        is_win: false,
        is_rejected: false,
        cancel_reason: '',
        created_at: iso(-1_800_000),
      },
    ];

    if (isBidder) {
      const myPrice = Number(auction.detail.trading?.your?.last_bet ?? current + 1000);
      bets.push({
        id: (auction.detail.main?.id ?? 1) * 100 + 2,
        auction_uuid: uuid,
        auction_id: auction.detail.main?.id,
        subscriber_id: MY_SUBSCRIBER_ID,
        organization_name: 'Моя компания',
        contact_name: 'Я',
        price_with_vat: myPrice,
        price_no_vat: priceWithoutVat(myPrice),
        place: 2,
        is_win: false,
        is_rejected: false,
        cancel_reason: '',
        created_at: iso(-3_600_000),
      });
    }

    result[uuid] = bets;
  }

  return result;
}

function priceWithoutVat(price: number): number {
  return Math.round((price / 1.2) * 100) / 100;
}

const auctions: StoreAuction[] = Array.from({ length: SEED_COUNT }, (_, index) =>
  createAuction(index),
);

const betsByAuction: Record<string, StoreBet[]> = createSeedBets(auctions);

export const auctionStore = {
  auctions,
  betsByAuction,
};

export function omitAuctionUuid<T extends { auction_uuid: string }>(
  bets: T[],
): Array<Omit<T, 'auction_uuid'>> {
  return bets.map((bet) => {
    const { auction_uuid: auctionUuid, ...rest } = bet;
    void auctionUuid;
    return rest;
  });
}

function clone<T>(value: T): T {
  return structuredClone(value);
}

function isDownAuction(auction: StoreAuction): boolean {
  return auction.detail.main?.auc_type === AuctionType.Down;
}

function recalculatePlaces(auctionUuid: string, lowerIsBetter: boolean): void {
  const list = betsByAuction[auctionUuid] ?? [];
  const active = list.filter((b) => !b.is_rejected && !b.cancel_reason);

  active.sort((a, b) => {
    const left = Number(a.price_with_vat ?? 0);
    const right = Number(b.price_with_vat ?? 0);
    return lowerIsBetter ? left - right : right - left;
  });

  active.forEach((bet, index) => {
    bet.place = index + 1;
    bet.is_win = index === 0;
  });

  list
    .filter((b) => b.is_rejected || !!b.cancel_reason)
    .forEach((bet) => {
      bet.place = null;
      bet.is_win = false;
    });
}

export function getListItems(): AuctionListItem[] {
  return auctions.map((a) => clone(a.list));
}

export function getAuctionByUuid(auctionUuid: string): AuctionShowResponse | undefined {
  const found = auctions.find((a) => a.detail.main?.order_uid === auctionUuid)?.detail;
  return found ? clone(found) : undefined;
}

export function getBetsFor(auctionUuid: string): StoreBet[] {
  return clone(betsByAuction[auctionUuid] ?? []);
}

export function formatBetListResponse(auctionUuid: string): BetListResponse & {
  count: number;
  active_count: number;
  count_uniq_transporters: number;
  hidden_history: boolean;
} {
  const bets = omitAuctionUuid(getBetsFor(auctionUuid));
  const active = bets.filter((b) => !b.is_rejected && !b.cancel_reason);
  const uniq = new Set(active.map((b) => b.subscriber_id).filter(Boolean));

  return {
    bets,
    count: bets.length,
    active_count: active.length,
    count_uniq_transporters: uniq.size,
    hidden_history: false,
  };
}

export function updateAuctionBet(auctionUuid: string, price: number): void {
  const auction = auctions.find((a) => a.detail.main?.order_uid === auctionUuid);
  if (!auction) return;

  const lowerIsBetter = isDownAuction(auction);
  const list = betsByAuction[auctionUuid] ?? (betsByAuction[auctionUuid] = []);
  const mine = list.find((b) => b.subscriber_id === MY_SUBSCRIBER_ID);
  const noVat = priceWithoutVat(price);

  if (mine) {
    mine.price_with_vat = price;
    mine.price_no_vat = noVat;
    mine.created_at = iso(0);
    mine.is_rejected = false;
    mine.cancel_reason = '';
  } else {
    list.push({
      id: Date.now(),
      auction_uuid: auctionUuid,
      auction_id: auction.detail.main?.id,
      subscriber_id: MY_SUBSCRIBER_ID,
      organization_name: 'Моя компания',
      contact_name: 'Я',
      price_with_vat: price,
      price_no_vat: noVat,
      place: list.length + 1,
      is_win: false,
      is_rejected: false,
      cancel_reason: '',
      created_at: iso(0),
    });
  }

  recalculatePlaces(auctionUuid, lowerIsBetter);

  const active = list.filter((b) => !b.is_rejected && !b.cancel_reason);
  const bestPrice = active.reduce<number | null>((best, bet) => {
    const value = Number(bet.price_with_vat ?? 0);
    if (best == null) return value;
    return lowerIsBetter ? Math.min(best, value) : Math.max(best, value);
  }, null);

  const current = bestPrice ?? price;
  const step = Number(
    auction.detail.trading?.price?.step ?? auction.detail.trading?.settings?.coefficient ?? 0,
  );
  const available = step > 0 ? (lowerIsBetter ? current - step : current + step) : current;
  const myBet = list.find((b) => b.subscriber_id === MY_SUBSCRIBER_ID);
  const isLeading = myBet?.place === 1;
  const userStatus = isLeading
    ? AuctionListItemTradingStatusMobile.Leading
    : AuctionListItemTradingStatusMobile.Losing;

  if (auction.detail.trading?.price) {
    auction.detail.trading.price.current = current;
    auction.detail.trading.price.current_no_vat = priceWithoutVat(current);
    auction.detail.trading.price.available = available;
    auction.detail.trading.price.available_no_vat = priceWithoutVat(available);
  }

  auction.detail.trading = {
    ...auction.detail.trading,
    can_set_bet: true,
    is_bidder: true,
    status_mobile: userStatus as typeof auction.detail.trading.status_mobile,
    your: {
      ...auction.detail.trading?.your,
      bet: true,
      last_bet: price,
      last_bet_with_vat: price,
    },
  };

  if (auction.list.trading?.price) {
    auction.list.trading.price.current = current;
    auction.list.trading.price.current_no_vat = priceWithoutVat(current);
  }

  auction.list.trading = {
    ...auction.list.trading,
    can_set_bet: true,
    is_bidder: true,
    is_available: true,
    status_mobile: userStatus,
    your: {
      ...auction.list.trading?.your,
      bet: true,
      last_bet: price,
    },
  };

  if (auction.list.main) {
    auction.list.main.price_per_km =
      auction.detail.trading?.price?.price_per_km ?? auction.list.main.price_per_km;
  }
}
