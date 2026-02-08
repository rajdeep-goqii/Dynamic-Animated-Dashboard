import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

interface WaveTerrainProps {
  width?: number;
  height?: number;
  resolution?: number;
  amplitude?: number;
  frequency?: number;
  speed?: number;
  color?: string;
  wireframe?: boolean;
}

export default function WaveTerrain({
  width = 10,
  height = 10,
  resolution = 100,
  amplitude = 1,
  frequency = 1,
  speed = 0.5,
  color = '#FF6B35',
  wireframe = false
}: WaveTerrainProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(width, height, resolution, resolution);
    return geo;
  }, [width, height, resolution]);

  useFrame((state) => {
    if (!meshRef.current) return;
    
    const positions = meshRef.current.geometry.attributes.position;
    const time = state.clock.elapsedTime * speed;
    
    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const y = positions.getY(i);
      
      const distance = Math.sqrt(x * x + y * y);
      const wave1 = Math.sin(distance * frequency - time) * amplitude;
      const wave2 = Math.sin(x * frequency * 0.5 + time * 0.7) * amplitude * 0.5;
      const wave3 = Math.cos(y * frequency * 0.5 - time * 0.5) * amplitude * 0.5;
      
      const z = wave1 + wave2 + wave3;
      positions.setZ(i, z);
    }
    
    positions.needsUpdate = true;
    meshRef.current.geometry.computeVertexNormals();
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 8, 12]} />
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        rotateSpeed={0.5}
        minDistance={5}
        maxDistance={25}
        maxPolarAngle={Math.PI / 2}
      />

      <ambientLight intensity={0.2} />
      <directionalLight position={[5, 5, 5]} intensity={1} color="#FF6B35" />
      <directionalLight position={[-5, 5, -5]} intensity={0.5} color="#00d4ff" />
      <pointLight position={[0, 5, 0]} intensity={1.5} color="#FF6B35" />

      <mesh 
        ref={meshRef} 
        geometry={geometry}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, 0]}
      >
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.2}
          metalness={0.8}
          roughness={0.2}
          wireframe={wireframe}
          side={THREE.DoubleSide}
        />
      </mesh>

      {!wireframe && (
        <mesh 
          geometry={geometry}
          rotation={[-Math.PI / 2, 0, 0]}
          position={[0, -0.01, 0]}
        >
          <meshBasicMaterial
            color={color}
            wireframe
            transparent
            opacity={0.2}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      <gridHelper
        args={[width * 1.5, 30, '#FF6B35', '#333333']}
        position={[0, -amplitude * 2, 0]}
      />
    </>
  );
}
