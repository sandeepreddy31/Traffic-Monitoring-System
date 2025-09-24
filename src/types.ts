export interface VehicleCount {
  cars: number;
  buses: number;
  suvs: number;
  total: number;
}

export interface TrafficData {
  date: string;
  vehicleCount: VehicleCount;
}