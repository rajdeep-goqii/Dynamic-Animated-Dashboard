import { useRef, useEffect } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

export type CameraMode = 'orbit' | 'fly' | 'fixed' | 'cinematic';
export type CameraPreset = 'default' | 'top' | 'front' | 'side' | 'isometric';

export interface CameraControlsProps {
  mode?: CameraMode;
  preset?: CameraPreset;
  autoRotate?: boolean;
  autoRotateSpeed?: number;
  enableDamping?: boolean;
  dampingFactor?: number;
  enableZoom?: boolean;
  enablePan?: boolean;
  enableRotate?: boolean;
  minDistance?: number;
  maxDistance?: number;
  minPolarAngle?: number;
  maxPolarAngle?: number;
  minAzimuthAngle?: number;
  maxAzimuthAngle?: number;
  target?: [number, number, number];
  cinematicPath?: Array<{ position: [number, number, number]; target: [number, number, number]; duration: number }>;
  onCameraChange?: (position: THREE.Vector3, target: THREE.Vector3) => void;
}

const CAMERA_PRESETS: Record<CameraPreset, { position: [number, number, number]; target: [number, number, number] }> = {
  default: { position: [5, 5, 5], target: [0, 0, 0] },
  top: { position: [0, 10, 0], target: [0, 0, 0] },
  front: { position: [0, 5, 10], target: [0, 0, 0] },
  side: { position: [10, 5, 0], target: [0, 0, 0] },
  isometric: { position: [7, 7, 7], target: [0, 0, 0] },
};

export default function CameraControls({
  mode = 'orbit',
  preset,
  autoRotate = false,
  autoRotateSpeed = 1,
  enableDamping = true,
  dampingFactor = 0.05,
  enableZoom = true,
  enablePan = true,
  enableRotate = true,
  minDistance = 2,
  maxDistance = 50,
  minPolarAngle = 0,
  maxPolarAngle = Math.PI / 2,
  minAzimuthAngle = -Infinity,
  maxAzimuthAngle = Infinity,
  target = [0, 0, 0],
  cinematicPath,
  onCameraChange,
}: CameraControlsProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera } = useThree();
  const cinematicIndexRef = useRef(0);
  const cinematicTimeRef = useRef(0);
  const cinematicStartPosRef = useRef<THREE.Vector3>(new THREE.Vector3());
  const cinematicStartTargetRef = useRef<THREE.Vector3>(new THREE.Vector3());

  useEffect(() => {
    if (preset && CAMERA_PRESETS[preset]) {
      const { position, target: presetTarget } = CAMERA_PRESETS[preset];
      camera.position.set(...position);
      if (controlsRef.current) {
        controlsRef.current.target.set(...presetTarget);
        controlsRef.current.update();
      }
    }
  }, [preset, camera]);

  useEffect(() => {
    if (controlsRef.current) {
      controlsRef.current.target.set(...target);
      controlsRef.current.update();
    }
  }, [target]);

  useFrame((_state, delta) => {
    if (!controlsRef.current) return;

    if (mode === 'cinematic' && cinematicPath && cinematicPath.length > 0) {
      const currentSegment = cinematicPath[cinematicIndexRef.current];
      if (!currentSegment) return;

      if (cinematicTimeRef.current === 0) {
        cinematicStartPosRef.current.copy(camera.position);
        cinematicStartTargetRef.current.copy(controlsRef.current.target);
      }

      cinematicTimeRef.current += delta;
      const progress = Math.min(cinematicTimeRef.current / currentSegment.duration, 1);

      const easedProgress = 1 - Math.pow(1 - progress, 3);

      camera.position.lerpVectors(
        cinematicStartPosRef.current,
        new THREE.Vector3(...currentSegment.position),
        easedProgress
      );

      controlsRef.current.target.lerpVectors(
        cinematicStartTargetRef.current,
        new THREE.Vector3(...currentSegment.target),
        easedProgress
      );

      if (progress >= 1) {
        cinematicIndexRef.current = (cinematicIndexRef.current + 1) % cinematicPath.length;
        cinematicTimeRef.current = 0;
      }

      controlsRef.current.update();
    }

    if (onCameraChange) {
      onCameraChange(camera.position, controlsRef.current.target);
    }
  });

  if (mode === 'fixed') {
    return null;
  }

  if (mode === 'fly') {
    return null;
  }

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping={enableDamping}
      dampingFactor={dampingFactor}
      autoRotate={autoRotate}
      autoRotateSpeed={autoRotateSpeed}
      enableZoom={enableZoom}
      enablePan={enablePan}
      enableRotate={enableRotate}
      minDistance={minDistance}
      maxDistance={maxDistance}
      minPolarAngle={minPolarAngle}
      maxPolarAngle={maxPolarAngle}
      minAzimuthAngle={minAzimuthAngle}
      maxAzimuthAngle={maxAzimuthAngle}
      target={target}
    />
  );
}
