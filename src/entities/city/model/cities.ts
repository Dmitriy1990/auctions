export interface City {
  id: number;
  name: string;
  nameFull?: string;
  latitude?: number | string;
  longitude?: number | string;
}

export const cities: City[] = [
  { id: 1, name: 'Москва', nameFull: 'г. Москва', latitude: 55.7558, longitude: 37.6173 },
  { id: 2, name: 'Санкт-Петербург', nameFull: 'г. Санкт-Петербург', latitude: 59.9343, longitude: 30.3351 },
  { id: 3, name: 'Казань', nameFull: 'г. Казань', latitude: 55.7961, longitude: 49.1064 },
  { id: 4, name: 'Екатеринбург', nameFull: 'г. Екатеринбург', latitude: 56.838, longitude: 60.597 },
  { id: 5, name: 'Новосибирск', nameFull: 'г. Новосибирск', latitude: 55.0302, longitude: 82.9204 },
  { id: 6, name: 'Краснодар', nameFull: 'г. Краснодар', latitude: 45.0572, longitude: 38.9872 },
  { id: 7, name: 'Ростов-на-Дону', nameFull: 'г. Ростов-на-Дону', latitude: 47.2225, longitude: 39.7187 },
  { id: 8, name: 'Нижний Новгород', nameFull: 'г. Нижний Новгород', latitude: 56.3268, longitude: 44.0059 },
  { id: 9, name: 'Самара', nameFull: 'г. Самара', latitude: 53.2411, longitude: 50.2212 },
  { id: 10, name: 'Челябинск', nameFull: 'г. Челябинск', latitude: 55.1644, longitude: 61.4368 },
];
