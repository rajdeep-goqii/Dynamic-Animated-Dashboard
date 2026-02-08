import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, OrbitControls, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

export interface GlobeDataPoint {
  lat: number;
  lng: number;
  value: number;
  label?: string;
}

interface DataGlobeProps {
  data?: GlobeDataPoint[];
  radius?: number;
  wireframe?: boolean;
  autoRotate?: boolean;
  color?: string;
}

function DataPoint({ 
  position, 
  value, 
  color = '#FF6B35' 
}: { 
  position: [number, number, number]; 
  value: number;
  color?: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const size = Math.max(0.05, Math.min(0.3, value / 100));
  
  useFrame((state) => {
    if (meshRef.current) {
      const pulse = Math.sin(state.clock.elapsedTime * 2 + value) * 0.5 + 0.5;
      meshRef.current.scale.setScalar(1 + pulse * 0.3);
    }
  });

  return (
    <group position={position}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[size, 8, 8]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.8}
          transparent
          opacity={0.9}
        />
      </mesh>
      <pointLight
        color={color}
        intensity={value / 50}
        distance={1}
        decay={2}
      />
    </group>
  );
}

function latLngToVector3(lat: number, lng: number, radius: number): [number, number, number] {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);

  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const y = radius * Math.cos(phi);
  const z = radius * Math.sin(phi) * Math.sin(theta);

  return [x, y, z];
}

export default function DataGlobe({
  data = [],
  radius = 2,
  wireframe = false,
  autoRotate = true,
  color = '#FF6B35'
}: DataGlobeProps) {
  const globeRef = useRef<THREE.Group>(null);
  
  const dataPoints = useMemo(() => 
    data.map(point => ({
      ...point,
      position: latLngToVector3(point.lat, point.lng, radius + 0.05)
    })),
    [data, radius]
  );

  useFrame((state) => {
    if (globeRef.current && autoRotate) {
      globeRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 8]} />
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        autoRotate={autoRotate}
        autoRotateSpeed={0.5}
        minDistance={4}
        maxDistance={15}
      />

      <ambientLight intensity={0.2} />
      
      <pointLight position={[10, 10, 10]} intensity={1} color="#FF6B35" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00d4ff" />

      <group ref={globeRef}>
        <Sphere args={[radius, 64, 64]}>
          <meshStandardMaterial
            color="#0a0a0a"
            emissive={color}
            emissiveIntensity={0.05}
            metalness={0.8}
            roughness={0.2}
            wireframe={wireframe}
            transparent
            opacity={0.8}
          />
        </Sphere>

        <Sphere args={[radius + 0.01, 64, 64]}>
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.1}
            wireframe
          />
        </Sphere>

        {dataPoints.map((point, index) => (
          <DataPoint
            key={`point-${index}`}
            position={point.position}
            value={point.value}
            color={color}
          />
        ))}
      </group>
    </>
  );
}
