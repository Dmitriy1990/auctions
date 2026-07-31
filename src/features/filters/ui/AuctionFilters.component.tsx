import { useState } from 'react';

import { Button } from '@/shared/ui/button';
import { auctionFiltersSchema, type AuctionFilters } from '../model';

import { AuctionTypeFilterComponent } from './AuctionTypeFilter.component';
import { AvailabilityFilterComponent } from './AvailabilityFilter.component';
import { BidderFilterComponent } from './BidderFilter.component';
import { CargoNumberFilterComponent } from './CargoNumberFilter.component';
import { CityFilterComponent } from './CityFilter.component';
import { DateFilterComponent } from './DateFilter.component';
import { FilterFieldComponent } from './FilterField.component';
import { PriceFilterComponent } from './PriceFilter.component';
import { StatusFilterComponent } from './StatusFilter.component';

interface Props {
  filters: AuctionFilters;
  onApply: (values: AuctionFilters) => void;
}

export function AuctionFiltersComponent({ filters, onApply }: Props) {
  const [draftFilters, setDraftFilters] = useState(filters);

  const handleChange = (values: Partial<AuctionFilters>) => {
    setDraftFilters((prev) => ({
      ...prev,
      ...values,
    }));
  };

  const handleReset = () => {
    const nextFilters = {
      ...auctionFiltersSchema.parse({}),
      pageSize: filters.pageSize,
    };

    setDraftFilters(nextFilters);
    onApply(nextFilters);
  };

  return (
    <div className="grid gap-4 rounded-lg border p-4 md:grid-cols-2 xl:grid-cols-4">
      <FilterFieldComponent label="Номер заявки">
        <CargoNumberFilterComponent
          value={draftFilters.cargo_num}
          onChange={(value) => handleChange({ cargo_num: value })}
        />
      </FilterFieldComponent>

      <FilterFieldComponent label="Статусы" className="xl:col-span-2">
        <StatusFilterComponent
          statuses={draftFilters.statuses}
          onChange={(statuses) => handleChange({ statuses })}
        />
      </FilterFieldComponent>

      <FilterFieldComponent label="Тип аукциона">
        <AuctionTypeFilterComponent
          value={draftFilters.auc_type}
          onChange={(auc_type) => handleChange({ auc_type })}
        />
      </FilterFieldComponent>

      <FilterFieldComponent label="Маршрут" className="xl:col-span-2">
        <CityFilterComponent
          loadCity={draftFilters.load_city}
          unloadCity={draftFilters.unload_city}
          onChange={(field, value) => handleChange({ [field]: value })}
        />
      </FilterFieldComponent>

      <FilterFieldComponent label="Дата погрузки" className="xl:col-span-2">
        <DateFilterComponent
          dateFrom={draftFilters.load_date_from}
          dateTo={draftFilters.load_date_to}
          onChange={(field, value) => handleChange({ [field]: value })}
        />
      </FilterFieldComponent>

      <FilterFieldComponent label="Цена, ₽">
        <PriceFilterComponent
          priceFrom={draftFilters.price_from}
          priceTo={draftFilters.price_to}
          onChange={(field, value) => handleChange({ [field]: value })}
        />
      </FilterFieldComponent>

      <div className="flex items-end gap-4 md:col-span-2 xl:col-span-1">
        <AvailabilityFilterComponent
          value={draftFilters.is_available}
          onChange={(is_available) => handleChange({ is_available })}
        />
        <BidderFilterComponent
          value={draftFilters.is_bidder}
          onChange={(is_bidder) => handleChange({ is_bidder })}
        />
      </div>

      <div className="col-span-full flex justify-end gap-2">
        <Button variant="outline" type="button" onClick={handleReset}>
          Сбросить
        </Button>
        <Button type="button" onClick={() => onApply({ ...draftFilters, page: 1 })}>
          Применить
        </Button>
      </div>
    </div>
  );
}
