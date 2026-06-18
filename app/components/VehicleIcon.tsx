'use client';
import { Bike, Truck, Container, Warehouse } from 'lucide-react';

export type VehicleIconType = 'bike' | 'truck-sm' | 'truck-md' | 'truck-lg';

interface VehicleIconProps {
  type: VehicleIconType;
  className?: string;
}

export function VehicleIcon({ type, className = 'w-6 h-6' }: VehicleIconProps) {
  switch (type) {
    case 'bike':
      return <Bike className={className} />;
    case 'truck-sm':
      return <Truck className={className} />;
    case 'truck-md':
      return <Container className={className} />;
    case 'truck-lg':
      return <Warehouse className={className} />;
    default:
      return <Truck className={className} />;
  }
}

export function getVehicleIconType(vehicleName: string): VehicleIconType {
  if (vehicleName.includes('máy')) return 'bike';
  if (vehicleName.includes('2000') || vehicleName.includes('2 Tấn') || vehicleName.includes('1500')) return 'truck-lg';
  if (vehicleName.includes('1000') || vehicleName.includes('1.5') || vehicleName.includes('750')) return 'truck-md';
  return 'truck-sm';
}
