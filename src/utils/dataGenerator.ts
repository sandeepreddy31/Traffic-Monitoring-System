import { TrafficData, VehicleCount } from '../types';

/**
 * Generates random traffic data for a specified number of days
 * @param days Number of days to generate data for
 * @returns Array of TrafficData objects
 */
export function generateTrafficData(days: number): TrafficData[] {
  const data: TrafficData[] = [];
  const today = new Date();
  
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(today.getDate() - i);
    
    // Generate random counts with some patterns
    // Weekends have less traffic
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;
    const multiplier = isWeekend ? 0.7 : 1;
    
    // Base counts
    const baseCars = Math.floor(Math.random() * 100) + 200;
    const baseBuses = Math.floor(Math.random() * 20) + 30;
    const baseSuvs = Math.floor(Math.random() * 50) + 100;
    
    // Apply multiplier and add some randomness
    const cars = Math.floor((baseCars * multiplier) + (Math.random() * 50 - 25));
    const buses = Math.floor((baseBuses * multiplier) + (Math.random() * 10 - 5));
    const suvs = Math.floor((baseSuvs * multiplier) + (Math.random() * 30 - 15));
    const total = cars + buses + suvs;
    
    data.push({
      date: date.toISOString(),
      vehicleCount: {
        cars,
        buses,
        suvs,
        total
      }
    });
  }
  
  return data;
}

/**
 * Generates a random vehicle count for the current day
 * @returns VehicleCount object
 */
export function generateTodayCount(): VehicleCount {
  const cars = Math.floor(Math.random() * 100) + 200;
  const buses = Math.floor(Math.random() * 20) + 30;
  const suvs = Math.floor(Math.random() * 50) + 100;
  
  return {
    cars,
    buses,
    suvs,
    total: cars + buses + suvs
  };
}