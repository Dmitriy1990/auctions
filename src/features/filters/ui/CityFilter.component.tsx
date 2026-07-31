import { CitySelectComponent } from './CitySelect.component';

interface Props {
  loadCity: string;
  unloadCity: string;
  onChange: (field: 'load_city' | 'unload_city', value: string) => void;
}

export function CityFilterComponent({ loadCity, unloadCity, onChange }: Props) {
  return (
    <div className="grid grid-cols-2 gap-2">
      <CitySelectComponent
        placeholder="Погрузка"
        value={loadCity}
        onChange={(value) => onChange('load_city', value)}
      />
      <CitySelectComponent
        placeholder="Разгрузка"
        value={unloadCity}
        onChange={(value) => onChange('unload_city', value)}
      />
    </div>
  );
}
