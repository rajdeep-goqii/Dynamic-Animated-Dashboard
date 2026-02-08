import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Torus, Box, Sphere } from '@react-three/drei';
import * as THREE from 'three';

interface CyberpunkLogoProps {
  autoRotate?: boolean;
  scale?: number;
  color?: string;
  accentColor?: string;
}

export default function CyberpunkLogo({
  autoRotate = true,
  scale = 1,
  color = '#FF6B35',
  accentColor = '#00d4ff'
}: CyberpunkLogoProps) {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;
    
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y = time * 0.3;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = time * 0.5;
      ring1Ref.current.rotation.y = time * 0.3;
    }

    if (ring2Ref.current) {
      ring2Ref.current.rotation.x = -time * 0.4;
      ring2Ref.current.rotation.z = time * 0.2;
    }

    if (ring3Ref.current) {
      ring3Ref.current.rotation.y = time * 0.6;
      ring3Ref.current.rotation.z = -time * 0.3;
    }

    if (coreRef.current) {
      const pulse = Math.sin(time * 2) * 0.5 + 0.5;
      coreRef.current.scale.setScalar(1 + pulse * 0.2);
      
      const material = coreRef.current.material as THREE.MeshStandardMaterial;
      material.emissiveIntensity = 0.5 + pulse * 0.5;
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
      <pointLight position={[5, 5, 5]} intensity={1.5} color={color} />
      <pointLight position={[-5, -5, -5]} intensity={1} color={accentColor} />
      <pointLight position={[0, 0, 8]} intensity={0.8} color="#ffffff" />

      <group ref={groupRef} scale={scale}>
        <Torus
          ref={ring1Ref}
          args={[2, 0.05, 16, 100]}
        >
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.6}
            metalness={0.9}
            roughness={0.1}
          />
        </Torus>

        <Torus
          ref={ring2Ref}
          args={[1.5, 0.08, 16, 100]}
        >
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={0.5}
            metalness={0.8}
            roughness={0.2}
          />
        </Torus>

        <Torus
          ref={ring3Ref}
          args={[1, 0.06, 16, 100]}
        >
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.7}
            metalness={0.85}
            roughness={0.15}
          />
        </Torus>

        <Sphere
          ref={coreRef}
          args={[0.4, 32, 32]}
        >
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={1}
            metalness={0.5}
            roughness={0.1}
          />
        </Sphere>

        <Box args={[0.3, 0.3, 0.3]} position={[0.6, 0, 0]}>
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={0.6}
            metalness={0.7}
            roughness={0.3}
          />
        </Box>

        <Box args={[0.25, 0.25, 0.25]} position={[-0.6, 0, 0]}>
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.5}
            metalness={0.7}
            roughness={0.3}
          />
        </Box>

        <Box args={[0.2, 0.2, 0.2]} position={[0, 0.6, 0]}>
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={0.4}
            metalness={0.7}
            roughness={0.3}
          />
        </Box>

        <Box args={[0.2, 0.2, 0.2]} position={[0, -0.6, 0]}>
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.5}
            metalness={0.7}
            roughness={0.3}
          />
        </Box>

        <pointLight color={color} intensity={2} distance={3} />
      </group>
    </>
  );
}
