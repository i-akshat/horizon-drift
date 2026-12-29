import { useEffect, useState } from 'react';
import { gameBus } from '../core/events/bus';
import type { VehicleSpec } from '../core/types';
import { ShowcasePilot } from '../render/scenes/ShowcasePilot';

declare global {
  interface Window {
    CAR?: VehicleSpec;
    HD_SHOWCASE?: {
      open: () => void;
      close: () => void;
    };
  }
}

export function App() {
  const [showcaseOpen, setShowcaseOpen] = useState(false);
  const [vehicle, setVehicle] = useState<VehicleSpec | null>(() => window.CAR ?? null);

  useEffect(() => {
    const offCar = gameBus.on('VEHICLE_CHANGED', (car) => setVehicle(car));
    const onLegacyCar = (ev: Event) => {
      const detail = (ev as CustomEvent<VehicleSpec>).detail;
      if (detail) {
        setVehicle(detail);
        gameBus.emit('VEHICLE_CHANGED', detail);
      }
    };
    window.addEventListener('hd:car-change', onLegacyCar);
    window.HD_SHOWCASE = {
      open: () => setShowcaseOpen(true),
      close: () => setShowcaseOpen(false)
    };
    return () => {
      offCar();
      window.removeEventListener('hd:car-change', onLegacyCar);
    };
  }, []);

  if (!showcaseOpen) return null;
  return <ShowcasePilot vehicle={vehicle} onClose={() => setShowcaseOpen(false)} />;
}
