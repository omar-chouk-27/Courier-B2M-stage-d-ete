export interface CourierLocation {
  id: number;
  courierId: number;
  courierName: string;
  latitude: number;
  longitude: number;
  accuracy?: number;
  address?: string;
  createdAt: Date;
}

export interface UpdateLocationRequest {
  latitude: number;
  longitude: number;
  accuracy?: number;
  address?: string;
}
