import { useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { VehicleSpec } from '../../core/types';

function DetailedWheel({ x, z }: { x: number; z: number }) {
  const side = x < 0 ? -1 : 1;
  return (
    <group position={[x, -0.12, z]} rotation={[0, 0, Math.PI / 2]}>
      <mesh castShadow><cylinderGeometry args={[0.38, 0.38, 0.3, 36]} /><meshStandardMaterial color="#090c10" roughness={0.9} metalness={0.08} /></mesh>
      <mesh position={[0, side * 0.158, 0]}><cylinderGeometry args={[0.25, 0.25, 0.02, 32]} /><meshStandardMaterial color="#87929b" roughness={0.24} metalness={0.94} /></mesh>
      <mesh position={[0, side * 0.172, 0]}><cylinderGeometry args={[0.11, 0.11, 0.025, 24]} /><meshStandardMaterial color="#d1d8dc" roughness={0.2} metalness={0.96} /></mesh>
      {Array.from({ length: 5 }, (_, i) => <mesh key={i} position={[0, side * 0.175, 0]} rotation={[0, i * Math.PI / 5, 0]}><boxGeometry args={[0.035, 0.025, 0.23]} /><meshStandardMaterial color="#d6dde0" roughness={0.25} metalness={0.9} /></mesh>)}
      <mesh position={[side * 0.18, 0.02, 0.19]}><boxGeometry args={[0.08, 0.17, 0.13]} /><meshStandardMaterial color="#d94b31" emissive="#9a1e0b" emissiveIntensity={0.28} /></mesh>
    </group>
  );
}

function ShowcaseVehicle({ paintHex }: { paintHex: number }) {
  const groupRef = useRef<THREE.Group>(null);
  const wheels: Array<[number, number]> = [[-0.96, 1.38], [0.96, 1.38], [-0.98, -1.38], [0.98, -1.38]];
  useFrame((_, delta) => { if (groupRef.current) groupRef.current.rotation.y += Math.min(delta, 0.05) * 0.14; });
  return (
    <group ref={groupRef} position={[0, 0.5, 0]}>
      {/* Rounded GT body, hood and rear haunches replace the old box-only silhouette. */}
      <mesh position={[0, 0.03, 0]} scale={[1.02, 0.25, 2.3]} castShadow receiveShadow><sphereGeometry args={[1, 40, 22]} /><meshPhysicalMaterial color={paintHex} metalness={0.72} roughness={0.2} clearcoat={1} clearcoatRoughness={0.055} envMapIntensity={1.45} /></mesh>
      <mesh position={[0, 0.075, 1.23]} scale={[0.94, 0.18, 0.92]} castShadow><sphereGeometry args={[1, 32, 18]} /><meshPhysicalMaterial color={paintHex} metalness={0.68} roughness={0.22} clearcoat={1} /></mesh>
      <mesh position={[0, 0.07, -1.32]} scale={[0.94, 0.16, 0.78]} castShadow><sphereGeometry args={[1, 32, 18]} /><meshPhysicalMaterial color={paintHex} metalness={0.7} roughness={0.23} clearcoat={1} /></mesh>
      {/* Raised glasshouse, windshield and rear glass. */}
      <mesh position={[0, 0.34, -0.18]} scale={[0.69, 0.29, 1.05]} castShadow><sphereGeometry args={[1, 32, 18]} /><meshPhysicalMaterial color="#101923" metalness={0.66} roughness={0.16} clearcoat={0.8} /></mesh>
      <mesh position={[0, 0.39, 0.48]} rotation={[0.28, 0, 0]}><planeGeometry args={[1.16, 0.54]} /><meshPhysicalMaterial color="#78a6bd" metalness={0.58} roughness={0.12} transparent opacity={0.62} /></mesh>
      <mesh position={[0, 0.39, -0.88]} rotation={[-0.28, Math.PI, 0]}><planeGeometry args={[1.08, 0.49]} /><meshPhysicalMaterial color="#6d8fa7" metalness={0.52} roughness={0.16} transparent opacity={0.56} /></mesh>
      {([-1, 1] as const).map(side => <group key={side}>
        <mesh position={[side * 0.7, 0.31, -0.18]}><boxGeometry args={[0.025, 0.31, 1.55]} /><meshStandardMaterial color="#202a32" metalness={0.8} roughness={0.24} /></mesh>
        <mesh position={[side * 0.71, 0.38, 0.53]} rotation={[0, side * 0.18, 0]}><planeGeometry args={[0.42, 0.28]} /><meshPhysicalMaterial color="#6e9bb0" metalness={0.5} roughness={0.17} transparent opacity={0.55} side={2} /></mesh>
        <mesh position={[side * 1.02, 0.18, 0.48]}><boxGeometry args={[0.24, 0.12, 0.23]} /><meshPhysicalMaterial color={paintHex} metalness={0.68} roughness={0.22} clearcoat={1} /></mesh>
        <mesh position={[side * 1.04, 0.21, 0.48]}><boxGeometry args={[0.08, 0.035, 0.12]} /><meshBasicMaterial color="#d8f4ff" /></mesh>
        <mesh position={[side * 0.86, -0.1, -0.05]}><boxGeometry args={[0.13, 0.045, 2.45]} /><meshStandardMaterial color="#10151a" metalness={0.46} roughness={0.48} /></mesh>
        <mesh position={[side * 0.88, 0.18, 1]}><boxGeometry args={[0.035, 0.065, 0.27]} /><meshBasicMaterial color="#ffbf78" /></mesh>
        {[-0.26, -0.38, -0.5].map(z => <mesh key={z} position={[side * 0.91, 0.14, z]}><boxGeometry args={[0.045, 0.02, 0.11]} /><meshStandardMaterial color="#111820" metalness={0.5} roughness={0.45} /></mesh>)}
      </group>)}
      {/* Layered grille and jewel headlights. */}
      <mesh position={[0, -0.02, 2.2]}><boxGeometry args={[1.28, 0.18, 0.11]} /><meshStandardMaterial color="#080b10" metalness={0.48} roughness={0.52} /></mesh>
      {Array.from({ length: 9 }, (_, i) => <mesh key={i} position={[-0.48 + i * 0.12, -0.02, 2.264]}><boxGeometry args={[0.018, 0.14, 0.018]} /><meshStandardMaterial color="#59626a" metalness={0.72} roughness={0.34} /></mesh>)}
      {([-0.67, 0.67] as const).map(x => <group key={x}><mesh position={[x, 0.18, 2.08]}><boxGeometry args={[0.42, 0.13, 0.055]} /><meshStandardMaterial color="#101820" metalness={0.4} roughness={0.2} /></mesh><mesh position={[x, 0.19, 2.112]}><boxGeometry args={[0.34, 0.045, 0.018]} /><meshBasicMaterial color="#d9f2ff" /></mesh><mesh position={[x, 0.19, 2.13]}><sphereGeometry args={[0.035, 12, 8]} /><meshBasicMaterial color="#ffffff" /></mesh></group>)}
      <mesh position={[0, -0.18, 2.23]}><boxGeometry args={[1.96, 0.055, 0.33]} /><meshStandardMaterial color="#10151b" metalness={0.52} roughness={0.4} /></mesh>
      {/* Functional-looking diffuser, twin exhausts and supported wing. */}
      <mesh position={[0, -0.14, -2.13]}><boxGeometry args={[1.55, 0.12, 0.19]} /><meshStandardMaterial color="#0a0d12" metalness={0.5} roughness={0.45} /></mesh>
      {([-0.45, 0.45] as const).map(x => <mesh key={x} position={[x, -0.16, -2.22]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.075, 0.075, 0.08, 16]} /><meshStandardMaterial color="#aeb9c1" metalness={0.9} roughness={0.2} /></mesh>)}
      {([-0.58, 0.58] as const).map(x => <mesh key={x} position={[x, 0.08, -2.11]}><boxGeometry args={[0.045, 0.28, 0.12]} /><meshStandardMaterial color="#272d33" metalness={0.68} roughness={0.32} /></mesh>)}
      <mesh position={[0, 0.245, -2.17]}><boxGeometry args={[1.96, 0.045, 0.24]} /><meshStandardMaterial color="#1b2128" metalness={0.64} roughness={0.3} /></mesh>
      {wheels.map(([x, z]) => <DetailedWheel key={`${x}_${z}`} x={x} z={z} />)}
      <mesh position={[0, 0.32, 0.12]}><boxGeometry args={[0.045, 0.016, 0.52]} /><meshStandardMaterial color="#ffd08a" emissive="#e87a42" emissiveIntensity={0.32} /></mesh>
    </group>
  );
}

function StudioStage() {
  return <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, 0]} receiveShadow><circleGeometry args={[4.5, 96]} /><meshStandardMaterial color="#0c1219" metalness={0.52} roughness={0.32} /></mesh>
    <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}><torusGeometry args={[3.65, 0.012, 8, 120]} /><meshBasicMaterial color="#ff704b" transparent opacity={0.75} /></mesh>
    <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.008, 0]}><torusGeometry args={[3.9, 0.006, 6, 120]} /><meshBasicMaterial color="#3c9cc4" transparent opacity={0.58} /></mesh>
  </group>;
}

function ShowcaseControls() {
  const { camera, gl } = useThree();
  const drag = useRef<{ x: number; y: number } | null>(null);
  const orbit = useRef({ azimuth: 0.72, polar: 1.12, distance: 7.2 });
  useEffect(() => {
    const canvas = gl.domElement;
    const onDown = (event: PointerEvent) => {
      drag.current = { x: event.clientX, y: event.clientY };
      canvas.setPointerCapture?.(event.pointerId);
    };
    const onMove = (event: PointerEvent) => {
      if (!drag.current) return;
      orbit.current.azimuth -= (event.clientX - drag.current.x) * 0.006;
      orbit.current.polar = Math.max(0.65, Math.min(1.42, orbit.current.polar + (event.clientY - drag.current.y) * 0.004));
      drag.current = { x: event.clientX, y: event.clientY };
    };
    const onUp = (event: PointerEvent) => {
      drag.current = null;
      if (canvas.hasPointerCapture?.(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
    };
    const onWheel = (event: WheelEvent) => {
      event.preventDefault();
      orbit.current.distance = Math.max(3.4, Math.min(9, orbit.current.distance + event.deltaY * 0.004));
    };
    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);
    canvas.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      canvas.removeEventListener('wheel', onWheel);
    };
  }, [gl]);
  useFrame((_, delta) => {
    const { azimuth, polar, distance } = orbit.current;
    const target = new THREE.Vector3(
      distance * Math.sin(polar) * Math.sin(azimuth),
      distance * Math.cos(polar) + 0.8,
      distance * Math.sin(polar) * Math.cos(azimuth)
    );
    camera.position.lerp(target, Math.min(1, delta * 7));
    camera.lookAt(0, 0.25, 0);
  });
  return null;
}

interface ShowcasePilotProps { vehicle: VehicleSpec | null; onClose: () => void; }
export function ShowcasePilot({ vehicle, onClose }: ShowcasePilotProps) {
  const paintColor = vehicle?.paint ?? 0xff5733;
  const dialogRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const focusable = () => Array.from(dialog.querySelectorAll<HTMLElement>('button:not(:disabled), [href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])'));
    focusable()[0]?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      }
      if (event.key !== 'Tab') return;
      const items = focusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      previousFocus?.focus();
    };
  }, [onClose]);
  return <div ref={dialogRef} className="hd-r3f-modal" role="dialog" aria-modal="true" aria-labelledby="hd-showcase-title" aria-describedby="hd-showcase-help">
    <div className="hd-r3f-card">
      <div className="hd-r3f-head"><div><h3 id="hd-showcase-title">{vehicle?.name ?? 'HORIZON GT'}</h3><small id="hd-showcase-help">HORIZON GT STUDIO · DRAG TO INSPECT · SCROLL TO ZOOM</small></div><button type="button" className="hd-r3f-close" onClick={onClose}>CLOSE</button></div>
      <div className="hd-r3f-canvas"><Canvas shadows dpr={[1, 1.5]} camera={{ position: [4.8, 2.2, 5.2], fov: 38 }}>
        <color attach="background" args={['#080d13']} /><fog attach="fog" args={['#080d13', 9, 18]} />
        <ambientLight intensity={0.3} /><directionalLight position={[5, 8, 5]} intensity={2.4} color="#ffd7b5" castShadow shadow-mapSize={[1024, 1024]} /><directionalLight position={[-5, 4, -5]} intensity={1.35} color="#6eaeff" /><pointLight position={[0, 3, 1]} intensity={22} distance={10} color="#ff704b" />
        <StudioStage /><ShowcaseVehicle paintHex={paintColor} />
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.025, 0]} receiveShadow>
          <circleGeometry args={[3.6, 64]} />
          <meshBasicMaterial color="#020509" transparent opacity={0.42} />
        </mesh>
        <ShowcaseControls />
      </Canvas></div>
    </div>
  </div>;
}

