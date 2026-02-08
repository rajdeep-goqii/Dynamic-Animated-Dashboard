import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Sphere } from '@react-three/drei';
import * as THREE from 'three';

interface DataHelixProps {
  dataPoints?: number;
  radius?: number;
  height?: number;
  rotationSpeed?: number;
  color?: string;
  accentColor?: string;
}

function HelixPoint({
  position,
  value,
  color,
  delay
}: {
  position: [number, number, number];
  value: number;
  color: string;
  delay: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.elapsedTime + delay;
      const pulse = Math.sin(time * 3) * 0.5 + 0.5;
      meshRef.current.scale.setScalar(0.8 + pulse * 0.4);
      
      const material = meshRef.current.material as THREE.MeshStandardMaterial;
      material.emissiveIntensity = 0.4 + pulse * 0.6;
    }
  });

  const size = 0.1 + (value / 100) * 0.15;

  return (
    <Sphere ref={meshRef} args={[size, 16, 16]} position={position}>
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.5}
        metalness={0.6}
        roughness={0.3}
      />
    </Sphere>
  );
}

export default function DataHelix({
  dataPoints = 100,
  radius = 2,
  height = 10,
  rotationSpeed = 0.3,
  color = '#FF6B35',
  accentColor = '#00d4ff'
}: DataHelixProps) {
  const groupRef = useRef<THREE.Group>(null);
  const tubeRef = useRef<THREE.Mesh>(null);

  const helixData = useMemo(() => {
    const points: Array<{
      position: [number, number, number];
      value: number;
      color: string;
      delay: number;
    }> = [];

    /* eslint-disable react-hooks/purity */
    for (let i = 0; i < dataPoints; i++) {
      const t = (i / dataPoints) * Math.PI * 8;
      const y = (i / dataPoints) * height - height / 2;
      const x = Math.cos(t) * radius;
      const z = Math.sin(t) * radius;
      
      const value = 30 + Math.sin(t * 0.5) * 40 + Math.random() * 30;
      const useAccent = i % 10 === 0;
      
      points.push({
        position: [x, y, z],
        value,
        color: useAccent ? accentColor : color,
        delay: i * 0.05
      });
    }
    /* eslint-enable react-hooks/purity */

    return points;
  }, [dataPoints, radius, height, color, accentColor]);

  const tubePath = useMemo(() => {
    const points: THREE.Vector3[] = [];
    for (let i = 0; i <= 200; i++) {
      const t = (i / 200) * Math.PI * 8;
      const y = (i / 200) * height - height / 2;
      const x = Math.cos(t) * radius * 0.8;
      const z = Math.sin(t) * radius * 0.8;
      points.push(new THREE.Vector3(x, y, z));
    }
    return new THREE.CatmullRomCurve3(points);
  }, [radius, height]);

  const tubeGeometry = useMemo(() => {
    return new THREE.TubeGeometry(tubePath, 200, 0.05, 8, false);
  }, [tubePath]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * rotationSpeed;
    }

    if (tubeRef.current) {
      const material = tubeRef.current.material as THREE.MeshStandardMaterial;
      material.emissiveIntensity = 0.2 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[8, 5, 8]} />
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        rotateSpeed={0.5}
        minDistance={5}
        maxDistance={20}
      />

      <ambientLight intensity={0.2} />
      <pointLight position={[5, 5, 5]} intensity={1.5} color={color} />
      <pointLight position={[-5, 5, -5]} intensity={1} color={accentColor} />
      <pointLight position={[0, 8, 0]} intensity={1} color="#ffffff" />

      <group ref={groupRef}>
        <mesh ref={tubeRef} geometry={tubeGeometry}>
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.2}
            metalness={0.8}
            roughness={0.2}
            transparent
            opacity={0.4}
          />
        </mesh>

        {helixData.map((point, index) => (
          <HelixPoint
            key={`helix-point-${index}`}
            position={point.position}
            value={point.value}
            color={point.color}
            delay={point.delay}
          />
        ))}

        <pointLight position={[0, height / 2, 0]} color={color} intensity={1} distance={height} />
        <pointLight position={[0, -height / 2, 0]} color={accentColor} intensity={1} distance={height} />
      </group>

      <gridHelper
        args={[radius * 3, 20, color, '#333333']}
        position={[0, -height / 2 - 1, 0]}
      />
    </>
  );
}
