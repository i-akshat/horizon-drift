import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import type * as THREE from 'three';
import type { VehicleSpec } from '../../core/types';

interface ShowcaseVehicleProps {
  paintHex: number;
}

function ShowcaseVehicle({ paintHex }: ShowcaseVehicleProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += Math.min(delta, 0.05) * 0.35;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0.45, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[1.9, 0.48, 4.35]} />
        <meshPhysicalMaterial
          color={paintHex}
          metalness={0.62}
          roughness={0.26}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </mesh>
      <mesh position={[0, 0.38, -0.15]} castShadow>
        <boxGeometry args={[1.45, 0.36, 2.05]} />
        <meshStandardMaterial color={0x0c1118} metalness={0.85} roughness={0.12} />
      </mesh>
      {([-0.92, 0.92] as const).map((x) =>
        ([-1.35, 1.35] as const).map((z) => (
          <mesh key={`${x}_${z}`} position={[x, -0.14, z]} rotation={[0, 0, Math.PI / 2]} castShadow>
            <cylinderGeometry args={[0.34, 0.34, 0.26, 24]} />
            <meshStandardMaterial color={0x171a1f} roughness={0.82} metalness={0.15} />
          </mesh>
        ))
      )}
    </group>
  );
}

interface ShowcasePilotProps {
  vehicle: VehicleSpec | null;
  onClose: () => void;
}

export function ShowcasePilot({ vehicle, onClose }: ShowcasePilotProps) {
  const paintColor = vehicle?.paint ?? 0xff5733;
  return (
    <div className="hd-r3f-modal" role="dialog" aria-modal="true" aria-label="R3F Vehicle Showcase">
      <div className="hd-r3f-card">
        <div className="hd-r3f-head">
          <div>
            <h3>{vehicle?.name ?? 'HORIZON GT'}</h3>
            <small>R3F + DREI SHOWCASE PILOT · DRAG TO ORBIT</small>
          </div>
          <button type="button" className="hd-r3f-close" onClick={onClose}>
            CLOSE
          </button>
        </div>
        <div className="hd-r3f-canvas">
          <Canvas shadows dpr={[1, 1.5]} camera={{ position: [4.8, 2.2, 5.2], fov: 38 }}>
            <color attach="background" args={['#090e15']} />
            <ambientLight intensity={0.45} />
            <directionalLight position={[5, 8, 5]} intensity={2.1} color="#ffd7b5" castShadow />
            <directionalLight position={[-5, 4, -5]} intensity={1.1} color="#6eaeff" />
            <ShowcaseVehicle paintHex={paintColor} />
            <ContactShadows position={[0, 0.01, 0]} opacity={0.6} scale={10} blur={2.2} far={4} />
            <OrbitControls enablePan={false} minDistance={3.2} maxDistance={9} maxPolarAngle={Math.PI / 2 - 0.08} />
          </Canvas>
        </div>
      </div>
    </div>
  );
}
