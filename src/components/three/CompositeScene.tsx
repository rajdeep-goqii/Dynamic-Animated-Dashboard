import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Text } from '@react-three/drei';
import * as THREE from 'three';

interface CompositeSceneProps {
  showParticles?: boolean;
  showLogo?: boolean;
  particleCount?: number;
}

function FloatingParticles({ count = 1000 }: { count?: number }) {
  const pointsRef = useRef<THREE.Points>(null);
  
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    /* eslint-disable react-hooks/purity */
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    /* eslint-enable react-hooks/purity */
    return pos;
  }, [count]);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.02}
        color="#FF6B35"
        transparent
        opacity={0.3}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function CenterPiece() {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    if (groupRef.current) {
      groupRef.current.rotation.y = time * 0.1;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = time * 0.3;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = time * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh ref={ring1Ref}>
        <torusGeometry args={[1.5, 0.05, 16, 100]} />
        <meshStandardMaterial
          color="#FF6B35"
          emissive="#FF6B35"
          emissiveIntensity={0.5}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      <mesh ref={ring2Ref}>
        <torusGeometry args={[1, 0.05, 16, 100]} />
        <meshStandardMaterial
          color="#00d4ff"
          emissive="#00d4ff"
          emissiveIntensity={0.4}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      <mesh>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshStandardMaterial
          color="#FF6B35"
          emissive="#FF6B35"
          emissiveIntensity={1}
          metalness={0.5}
          roughness={0.1}
        />
      </mesh>

      <pointLight color="#FF6B35" intensity={2} distance={5} />
    </group>
  );
}

function InfoText({ position, text }: { position: [number, number, number]; text: string }) {
  return (
    <Text
      position={position}
      fontSize={0.3}
      color="#ffffff"
      anchorX="center"
      anchorY="middle"
      outlineWidth={0.02}
      outlineColor="#000000"
    >
      {text}
    </Text>
  );
}

export default function CompositeScene({
  showParticles = true,
  showLogo = true,
  particleCount = 1000
}: CompositeSceneProps) {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 2, 8]} />
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        autoRotate
        autoRotateSpeed={0.3}
        minDistance={4}
        maxDistance={20}
      />

      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#FF6B35" />
      <pointLight position={[-5, 5, -5]} intensity={0.8} color="#00d4ff" />
      <directionalLight position={[0, 10, 0]} intensity={0.5} />

      {showParticles && <FloatingParticles count={particleCount} />}
      
      {showLogo && <CenterPiece />}

      <InfoText position={[0, 3, 0]} text="3D Composite Scene" />

      <gridHelper args={[20, 40, '#FF6B35', '#333333']} position={[0, -2, 0]} />
    </>
  );
}
