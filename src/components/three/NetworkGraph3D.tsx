import { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Text } from '@react-three/drei';
import * as THREE from 'three';

export interface GraphNode {
  id: string;
  label: string;
  group?: number;
  value?: number;
}

export interface GraphLink {
  source: string;
  target: string;
  value?: number;
}

interface NetworkGraph3DProps {
  nodes: GraphNode[];
  links: GraphLink[];
  spread?: number;
  nodeSize?: number;
  showLabels?: boolean;
}

function Node({ 
  position, 
  label, 
  color = '#FF6B35',
  size = 0.3,
  isHovered,
  onHover
}: { 
  position: [number, number, number]; 
  label: string;
  color?: string;
  size?: number;
  isHovered: boolean;
  onHover: (hovering: boolean) => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      const scale = isHovered ? 1.5 : 1;
      meshRef.current.scale.lerp(new THREE.Vector3(scale, scale, scale), 0.1);
    }
  });

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onPointerOver={() => onHover(true)}
        onPointerOut={() => onHover(false)}
      >
        <sphereGeometry args={[size, 32, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isHovered ? 0.8 : 0.4}
          metalness={0.5}
          roughness={0.3}
        />
      </mesh>
      {isHovered && (
        <>
          <pointLight
            color={color}
            intensity={2}
            distance={3}
            decay={2}
          />
          <Text
            position={[0, size + 0.3, 0]}
            fontSize={0.15}
            color="#ffffff"
            anchorX="center"
            anchorY="bottom"
            outlineWidth={0.02}
            outlineColor="#000000"
          >
            {label}
          </Text>
        </>
      )}
    </group>
  );
}

function Link({ 
  start, 
  end, 
  color = '#FF6B35',
  opacity = 0.3
}: { 
  start: [number, number, number]; 
  end: [number, number, number];
  color?: string;
  opacity?: number;
}) {
  const lineRef = useRef<THREE.Line>(null);
  
  const points = useMemo(() => [new THREE.Vector3(...start), new THREE.Vector3(...end)], [start, end]);
  
  const geometry = useMemo(() => {
    return new THREE.BufferGeometry().setFromPoints(points);
  }, [points]);

  const material = useMemo(() => {
    return new THREE.LineBasicMaterial({ 
      color, 
      transparent: true, 
      opacity 
    });
  }, [color, opacity]);

  useFrame((state) => {
    if (lineRef.current && lineRef.current.material) {
      const mat = lineRef.current.material as THREE.LineBasicMaterial;
      mat.opacity = opacity + Math.sin(state.clock.elapsedTime * 2) * 0.1;
    }
  });

  const line = useMemo(() => new THREE.Line(geometry, material), [geometry, material]);

  return <primitive ref={lineRef} object={line} />;
}

export default function NetworkGraph3D({
  nodes,
  links,
  spread = 5,
  nodeSize = 0.2,
  showLabels = true
}: NetworkGraph3DProps) {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  
  const nodePositions = useMemo(() => {
    const positions = new Map<string, [number, number, number]>();
    
    nodes.forEach((node, index) => {
      const angle = (index / nodes.length) * Math.PI * 2;
      const radius = spread * (0.5 + (node.group || 0) * 0.3);
      const height = ((node.value || 50) - 50) * 0.05;
      
      positions.set(node.id, [
        Math.cos(angle) * radius,
        height,
        Math.sin(angle) * radius
      ]);
    });
    
    return positions;
  }, [nodes, spread]);

  const colors = ['#FF6B35', '#FF8C42', '#EF4444', '#F97316', '#FB923C'];

  return (
    <>
      <PerspectiveCamera makeDefault position={[spread * 1.5, spread, spread * 1.5]} />
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        rotateSpeed={0.5}
        minDistance={spread}
        maxDistance={spread * 3}
      />

      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1.5} color="#FF6B35" />
      <pointLight position={[-10, -10, -10]} intensity={1} color="#00d4ff" />

      {links.map((link, index) => {
        const start = nodePositions.get(link.source);
        const end = nodePositions.get(link.target);
        
        if (!start || !end) return null;
        
        const isConnectedToHovered = 
          hoveredNode === link.source || hoveredNode === link.target;
        
        return (
          <Link
            key={`link-${index}`}
            start={start}
            end={end}
            color={colors[index % colors.length]}
            opacity={isConnectedToHovered ? 0.8 : 0.3}
          />
        );
      })}

      {nodes.map((node) => {
        const position = nodePositions.get(node.id);
        if (!position) return null;

        return (
          <Node
            key={node.id}
            position={position}
            label={showLabels ? node.label : ''}
            color={colors[(node.group || 0) % colors.length]}
            size={nodeSize}
            isHovered={hoveredNode === node.id}
            onHover={(hovering) => setHoveredNode(hovering ? node.id : null)}
          />
        );
      })}

      <gridHelper
        args={[spread * 2, 20, '#FF6B35', '#333333']}
        position={[0, -spread * 0.5, 0]}
      />
    </>
  );
}
