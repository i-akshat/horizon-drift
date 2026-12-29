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

  const wheels: Array<[number, number]> = [
    [-0.94, 1.38],
    [0.94, 1.38],
    [-0.96, -1.38],
    [0.96, -1.38]
  ];

  return (
    <group ref={groupRef} position={[0, 0.44, 0]}>
      {/* Lower chassis & sculpted body */}
      <mesh position={[0, 0.02, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.92, 0.42, 4.46]} />
        <meshPhysicalMaterial
          color={paintHex}
          metalness={0.64}
          roughness={0.24}
          clearcoat={1}
          clearcoatRoughness={0.07}
        />
      </mesh>
      {/* Front nose slope */}
      <mesh position={[0, -0.04, 2.08]} rotation={[0.16, 0, 0]} castShadow>
        <boxGeometry args={[1.82, 0.24, 0.56]} />
        <meshPhysicalMaterial color={paintHex} metalness={0.64} roughness={0.24} clearcoat={1} />
      </mesh>
      {/* Carbon front splitter & side skirts */}
      <mesh position={[0, -0.2, 2.24]} castShadow>
        <boxGeometry args={[1.96, 0.05, 0.32]} />
        <meshStandardMaterial color={0x11151b} metalness={0.4} roughness={0.55} />
      </mesh>
      {([-0.94, 0.94] as const).map((x) => (
        <mesh key={x} position={[x, -0.19, 0]} castShadow>
          <boxGeometry args={[0.1, 0.05, 2.4]} />
          <meshStandardMaterial color={0x11151b} metalness={0.4} roughness={0.55} />
        </mesh>
      ))}
      {/* Tinted glasshouse cabin */}
      <mesh position={[0, 0.36, -0.18]} castShadow>
        <boxGeometry args={[1.42, 0.34, 1.98]} />
        <meshStandardMaterial color={0x0b1017} metalness={0.9} roughness={0.1} />
      </mesh>
      {/* Rear GT wing & uprights */}
      <mesh position={[0, 0.58, -2.06]} castShadow>
        <boxGeometry args={[1.88, 0.05, 0.34]} />
        <meshStandardMaterial color={0x11151b} metalness={0.5} roughness={0.35} />
      </mesh>
      {([-0.58, 0.58] as const).map((x) => (
        <mesh key={x} position={[x, 0.4, -2.04]} castShadow>
          <boxGeometry args={[0.05, 0.34, 0.14]} />
          <meshStandardMaterial color={0x11151b} metalness={0.6} roughness={0.4} />
        </mesh>
      ))}
      {/* Headlight & taillight light bars */}
      {([-0.68, 0.68] as const).map((x) => (
        <mesh key={`hl_${x}`} position={[x, 0.06, 2.25]}>
          <boxGeometry args={[0.36, 0.07, 0.04]} />
          <meshBasicMaterial color={0xe6f4ff} />
        </mesh>
      ))}
      <mesh position={[0, 0.14, -2.24]}>
        <boxGeometry args={[1.54, 0.06, 0.04]} />
        <meshBasicMaterial color={0xff2b2b} />
      </mesh>
      {/* Wheels, alloy hubs & brake rotors */}
      {wheels.map(([x, z]) => (
        <group key={`${x}_${z}`} position={[x, -0.14, z]} rotation={[0, 0, Math.PI / 2]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.34, 0.34, 0.27, 28]} />
            <meshStandardMaterial color={0x15181d} roughness={0.85} metalness={0.12} />
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.22, 0.22, 0.28, 16]} />
            <meshStandardMaterial color={0xb8c2cc} metalness={0.85} roughness={0.22} />
          </mesh>
          <mesh position={[0, x < 0 ? -0.04 : 0.04, 0]}>
            <cylinderGeometry args={[0.17, 0.17, 0.06, 16]} />
            <meshStandardMaterial color={0xff5733} metalness={0.6} roughness={0.35} />
          </mesh>
        </group>
      ))}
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
            <small>R3F + DREI STUDIO VIEW · DRAG TO ORBIT · SCROLL TO ZOOM</small>
          </div>
          <button type="button" className="hd-r3f-close" onClick={onClose}>
            CLOSE
          </button>
        </div>
        <div className="hd-r3f-canvas">
          <Canvas shadows dpr={[1, 1.5]} camera={{ position: [4.8, 2.2, 5.2], fov: 38 }}>
            <color attach="background" args={['#090e15']} />
            <ambientLight intensity={0.48} />
            <directionalLight position={[5, 8, 5]} intensity={2.2} color="#ffd7b5" castShadow />
            <directionalLight position={[-5, 4, -5]} intensity={1.15} color="#6eaeff" />
            <ShowcaseVehicle paintHex={paintColor} />
            <ContactShadows position={[0, 0.01, 0]} opacity={0.65} scale={10} blur={2.2} far={4} />
            <OrbitControls enablePan={false} minDistance={3.2} maxDistance={9} maxPolarAngle={Math.PI / 2 - 0.08} />
          </Canvas>
        </div>
      </div>
    </div>
  );
}
