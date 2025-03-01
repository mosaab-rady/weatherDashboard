export interface LocationModel {
  id: string;
  isDefault: boolean;
  userId: string;
  name: string;
  region: string;
  country: string;
  lat: number;
  lon: number;
  tz_id: string;
  localtime: string;
}
