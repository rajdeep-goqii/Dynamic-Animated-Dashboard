import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useUIStore } from '../../store/uiStore';

interface ParticleSystemProps {
  count?: number;
  spread?: number;
}

function generateParticleData(count: number, spread: number) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const velocities = new Float32Array(count * 3);

  const colorPalette = [
    new THREE.Color('#FF6B35'),
    new THREE.Color('#4A90E2'),
    new THREE.Color('#9D4EDD'),
  ];

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    
    positions[i3] = (Math.random() - 0.5) * spread;
    positions[i3 + 1] = (Math.random() - 0.5) * spread;
    positions[i3 + 2] = (Math.random() - 0.5) * spread;

    const color = colorPalette[Math.floor(Math.random() * colorPalette.length)];
    colors[i3] = color.r;
    colors[i3 + 1] = color.g;
    colors[i3 + 2] = color.b;

    const z = positions[i3 + 2];
    const distanceFromCamera = Math.abs(z + spread / 2);
    const normalizedDistance = distanceFromCamera / spread;
    sizes[i] = Math.max(0.1, 0.8 - normalizedDistance * 0.6);

    velocities[i3] = (Math.random() - 0.5) * 0.02;
    velocities[i3 + 1] = (Math.random() - 0.5) * 0.02;
    velocities[i3 + 2] = (Math.random() - 0.5) * 0.02;
  }

  return { positions, colors, sizes, velocities };
}

export default function ParticleSystem({ 
  count = 500, 
  spread = 50 
}: ParticleSystemProps) {
  const particlesEnabled = useUIStore((state) => state.particlesEnabled);
  const pointsRef = useRef<THREE.Points>(null);
  const timeRef = useRef(0);

  const particleData = useMemo(() => generateParticleData(count, spread), [count, spread]);
  const velocitiesRef = useRef(particleData.velocities);

  useFrame((_state, delta) => {
    if (!pointsRef.current || !particlesEnabled) return;

    timeRef.current += delta;
    const positions = pointsRef.current.geometry.attributes.position.array as Float32Array;
    const velocities = velocitiesRef.current;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      const noiseX = Math.sin(timeRef.current * 0.5 + i * 0.1) * 0.01;
      const noiseY = Math.cos(timeRef.current * 0.7 + i * 0.15) * 0.01;
      const noiseZ = Math.sin(timeRef.current * 0.3 + i * 0.2) * 0.01;

      positions[i3] += velocities[i3] + noiseX;
      positions[i3 + 1] += velocities[i3 + 1] + noiseY;
      positions[i3 + 2] += velocities[i3 + 2] + noiseZ;

      if (Math.abs(positions[i3]) > spread / 2) {
        positions[i3] = -positions[i3] * 0.9;
        velocities[i3] *= -0.8;
      }
      if (Math.abs(positions[i3 + 1]) > spread / 2) {
        positions[i3 + 1] = -positions[i3 + 1] * 0.9;
        velocities[i3 + 1] *= -0.8;
      }
      if (Math.abs(positions[i3 + 2]) > spread / 2) {
        positions[i3 + 2] = -positions[i3 + 2] * 0.9;
        velocities[i3 + 2] *= -0.8;
      }
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;
  });

  if (!particlesEnabled) {
    return null;
  }

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={particleData.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={particleData.colors}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={count}
          array={particleData.sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.5}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
