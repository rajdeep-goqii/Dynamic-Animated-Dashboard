import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls, Text, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';

export interface DataBar {
  label: string;
  value: number;
  color?: string;
}

interface DataBars3DProps {
  data: DataBar[];
  maxValue?: number;
  spacing?: number;
  barWidth?: number;
  barDepth?: number;
}

function Bar({ 
  position, 
  height, 
  label, 
  value, 
  color = '#FF6B35',
  barWidth = 0.8,
  barDepth = 0.8,
  isSelected,
  onSelect
}: { 
  position: [number, number, number]; 
  height: number; 
  label: string; 
  value: number;
  color?: string;
  barWidth?: number;
  barDepth?: number;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  
  useFrame(() => {
    if (meshRef.current) {
      if (hovered || isSelected) {
        meshRef.current.scale.x = THREE.MathUtils.lerp(meshRef.current.scale.x, 1.1, 0.1);
        meshRef.current.scale.z = THREE.MathUtils.lerp(meshRef.current.scale.z, 1.1, 0.1);
      } else {
        meshRef.current.scale.x = THREE.MathUtils.lerp(meshRef.current.scale.x, 1, 0.1);
        meshRef.current.scale.z = THREE.MathUtils.lerp(meshRef.current.scale.z, 1, 0.1);
      }
    }
  });

  const barColor = new THREE.Color(color);
  const emissiveIntensity = hovered ? 0.5 : isSelected ? 0.3 : 0.1;

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        position={[0, height / 2, 0]}
        onClick={onSelect}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[barWidth, height, barDepth]} />
        <meshStandardMaterial 
          color={barColor}
          emissive={barColor}
          emissiveIntensity={emissiveIntensity}
          metalness={0.6}
          roughness={0.4}
        />
      </mesh>
      
      {(hovered || isSelected) && (
        <>
          <pointLight
            position={[0, height + 0.5, 0]}
            color={color}
            intensity={hovered ? 2 : 1}
            distance={3}
            decay={2}
          />
          <Text
            position={[0, height + 0.5, 0]}
            fontSize={0.3}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
            outlineWidth={0.02}
            outlineColor="#000000"
          >
            {value}
          </Text>
        </>
      )}
      
      <Text
        position={[0, -0.3, 0]}
        fontSize={0.2}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        rotation={[-Math.PI / 2, 0, 0]}
      >
        {label}
      </Text>
    </group>
  );
}

export default function DataBars3D({ 
  data, 
  maxValue,
  spacing = 1.5,
  barWidth = 0.8,
  barDepth = 0.8
}: DataBars3DProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  
  const max = maxValue || Math.max(...data.map(d => d.value));
  const scaleFactor = 5 / max;
  
  const totalWidth = data.length * spacing;
  const startX = -(totalWidth / 2) + (spacing / 2);

  return (
    <>
      <PerspectiveCamera makeDefault position={[totalWidth * 0.6, 6, totalWidth * 0.6]} />
      <OrbitControls 
        enableDamping 
        dampingFactor={0.05}
        rotateSpeed={0.5}
        minDistance={5}
        maxDistance={20}
        maxPolarAngle={Math.PI / 2.2}
      />
      
      <ambientLight intensity={0.3} />
      
      <pointLight 
        position={[5, 8, 5]} 
        intensity={1.5} 
        color="#FF6B35"
        distance={20}
        decay={2}
      />
      
      <pointLight 
        position={[-5, 8, -5]} 
        intensity={1.2} 
        color="#00d4ff"
        distance={20}
        decay={2}
      />
      
      <pointLight 
        position={[0, 10, 0]} 
        intensity={1} 
        color="#ffffff"
        distance={25}
        decay={2}
      />

      <directionalLight
        position={[10, 10, 5]}
        intensity={0.5}
        color="#FF6B35"
        castShadow
      />

      {data.map((item, index) => (
        <Bar
          key={`${item.label}-${index}`}
          position={[startX + index * spacing, 0, 0]}
          height={item.value * scaleFactor}
          label={item.label}
          value={item.value}
          color={item.color}
          barWidth={barWidth}
          barDepth={barDepth}
          isSelected={selectedIndex === index}
          onSelect={() => setSelectedIndex(index === selectedIndex ? null : index)}
        />
      ))}

      <gridHelper 
        args={[totalWidth + 2, 20, '#FF6B35', '#333333']} 
        position={[0, 0, 0]} 
      />
    </>
  );
}
