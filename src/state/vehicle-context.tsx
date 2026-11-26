import { createContext, useContext, useEffect, useState, useSyncExternalStore } from 'react';
import { DemoVehicle } from '../domain/vehicle';

const VehicleContext = createContext<DemoVehicle | null>(null);
export function VehicleProvider({ children }: { children: React.ReactNode }) {
  const [device] = useState(() => new DemoVehicle());
  useEffect(() => { const timer = setInterval(() => device.tick(), 1000); return () => clearInterval(timer); }, [device]);
  return <VehicleContext value={device}>{children}</VehicleContext>;
}
export function useVehicle() {
  const device = useContext(VehicleContext);
  if (!device) throw new Error('VehicleProvider bulunamadı.');
  const state = useSyncExternalStore(device.subscribe, device.getSnapshot, device.getSnapshot);
  return { state, device };
}
