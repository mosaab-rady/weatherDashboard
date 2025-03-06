export interface CreateLocationModel {
  isDefault: boolean;
  userId: string;
  city: string;
  region: string;
  country: string;
  lat: number;
  lon: number;
  tz_id: string;
}
