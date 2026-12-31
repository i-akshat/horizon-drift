import { Component, type ErrorInfo, type ReactNode, useEffect, useState } from 'react';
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

interface BoundaryState {
  error: string | null;
}

class AppErrorBoundary extends Component<{ children: ReactNode }, BoundaryState> {
  state: BoundaryState = { error: null };

  static getDerivedStateFromError(err: Error): BoundaryState {
    return { error: err.message || 'Unexpected rendering error' };
  }

  componentDidCatch(err: Error, info: ErrorInfo): void {
    console.error('[HD] React boundary caught error:', err, info);
  }

  render() {
    if (this.state.error) {
      return (
        <div className="hd-r3f-modal" role="alertdialog" aria-modal="true" aria-label="Recovery dialog">
          <div className="hd-r3f-card" style={{ height: 'auto', maxWidth: 460, padding: 24 }}>
            <div className="hd-r3f-head" style={{ padding: '0 0 12px', marginBottom: 12 }}>
              <div>
                <h3>DISPLAY RECOVERY</h3>
                <small>{this.state.error}</small>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button type="button" className="hd-r3f-close" autoFocus onClick={() => window.location.reload()}>
                RELOAD GAME
              </button>
              <button type="button" className="hd-r3f-close" onClick={() => this.setState({ error: null })}>
                DISMISS
              </button>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export function App() {
  const [showcaseOpen, setShowcaseOpen] = useState(false);
  const [vehicle, setVehicle] = useState<VehicleSpec | null>(() => window.CAR ?? null);
  const [contextLost, setContextLost] = useState(false);

  useEffect(() => {
    const offCar = gameBus.on('VEHICLE_CHANGED', (car) => setVehicle(car));
    const onLegacyCar = (ev: Event) => {
      const detail = (ev as CustomEvent<VehicleSpec>).detail;
      if (detail) {
        setVehicle(detail);
        gameBus.emit('VEHICLE_CHANGED', detail);
      }
    };
    const onCtxLost = () => setContextLost(true);
    const onCtxRestored = () => setContextLost(false);

    window.addEventListener('hd:car-change', onLegacyCar);
    window.addEventListener('webglcontextlost', onCtxLost, true);
    window.addEventListener('webglcontextrestored', onCtxRestored, true);
    window.HD_SHOWCASE = {
      open: () => setShowcaseOpen(true),
      close: () => setShowcaseOpen(false)
    };
    return () => {
      offCar();
      window.removeEventListener('hd:car-change', onLegacyCar);
      window.removeEventListener('webglcontextlost', onCtxLost, true);
      window.removeEventListener('webglcontextrestored', onCtxRestored, true);
    };
  }, []);

  useEffect(() => {
    if (!contextLost) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') event.preventDefault();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [contextLost]);

  return (
    <AppErrorBoundary>
      {contextLost && (
        <div className="hd-r3f-modal" role="alertdialog" aria-modal="true" aria-labelledby="hd-context-title" aria-describedby="hd-context-copy">
          <div className="hd-r3f-card" style={{ height: 'auto', maxWidth: 460, padding: 24 }}>
            <div className="hd-r3f-head" style={{ padding: '0 0 12px', marginBottom: 12 }}>
              <div>
                <h3 id="hd-context-title">GRAPHICS CONTEXT INTERRUPTED</h3>
                <small id="hd-context-copy">The graphics device stopped responding. Reload to restore the race, or dismiss this notice and wait for the device to recover.</small>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button type="button" className="hd-r3f-close" autoFocus onClick={() => window.location.reload()}>
                RELOAD GAME
              </button>
              <button type="button" className="hd-r3f-close" onClick={() => setContextLost(false)}>
                DISMISS
              </button>
            </div>
          </div>
        </div>
      )}
      {showcaseOpen && <ShowcasePilot vehicle={vehicle} onClose={() => setShowcaseOpen(false)} />}
    </AppErrorBoundary>
  );
}

