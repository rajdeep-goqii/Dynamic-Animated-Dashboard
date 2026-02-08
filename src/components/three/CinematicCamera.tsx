import { useRef, useState, useEffect } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export interface CameraKeyframe {
  position: [number, number, number];
  target: [number, number, number];
  duration: number;
  easing?: 'linear' | 'easeIn' | 'easeOut' | 'easeInOut';
}

export interface CinematicCameraProps {
  keyframes: CameraKeyframe[];
  loop?: boolean;
  autoPlay?: boolean;
  onComplete?: () => void;
  onKeyframeChange?: (index: number) => void;
}

const EASING_FUNCTIONS = {
  linear: (t: number) => t,
  easeIn: (t: number) => t * t,
  easeOut: (t: number) => t * (2 - t),
  easeInOut: (t: number) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t),
};

export default function CinematicCamera({
  keyframes,
  loop = true,
  autoPlay = true,
  onComplete,
  onKeyframeChange,
}: CinematicCameraProps) {
  const { camera } = useThree();
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const currentKeyframeIndex = useRef(0);
  const keyframeTime = useRef(0);
  const startPosition = useRef(new THREE.Vector3());
  const endPosition = useRef(new THREE.Vector3());
  const startTarget = useRef(new THREE.Vector3());
  const endTarget = useRef(new THREE.Vector3());
  const currentTarget = useRef(new THREE.Vector3());

  useEffect(() => {
    if (keyframes.length > 0) {
      const firstKeyframe = keyframes[0];
      camera.position.set(...firstKeyframe.position);
      currentTarget.current.set(...firstKeyframe.target);
      camera.lookAt(currentTarget.current);
      
      if (keyframes.length > 1) {
        startPosition.current.copy(camera.position);
        startTarget.current.copy(currentTarget.current);
        
        const nextKeyframe = keyframes[1];
        endPosition.current.set(...nextKeyframe.position);
        endTarget.current.set(...nextKeyframe.target);
      }
    }
  }, [keyframes, camera]);

  useFrame((_state, delta) => {
    if (!isPlaying || keyframes.length < 2) return;

    const currentKeyframe = keyframes[currentKeyframeIndex.current];
    const nextIndex = (currentKeyframeIndex.current + 1) % keyframes.length;
    const nextKeyframe = keyframes[nextIndex];

    if (!currentKeyframe || !nextKeyframe) return;

    keyframeTime.current += delta;
    const progress = Math.min(keyframeTime.current / currentKeyframe.duration, 1);

    const easing = EASING_FUNCTIONS[currentKeyframe.easing || 'easeInOut'];
    const easedProgress = easing(progress);

    camera.position.lerpVectors(startPosition.current, endPosition.current, easedProgress);
    currentTarget.current.lerpVectors(startTarget.current, endTarget.current, easedProgress);
    camera.lookAt(currentTarget.current);

    if (progress >= 1) {
      keyframeTime.current = 0;
      currentKeyframeIndex.current = nextIndex;

      if (onKeyframeChange) {
        onKeyframeChange(nextIndex);
      }

      if (nextIndex === 0) {
        if (loop) {
          startPosition.current.set(...keyframes[0].position);
          startTarget.current.set(...keyframes[0].target);
          endPosition.current.set(...keyframes[1].position);
          endTarget.current.set(...keyframes[1].target);
        } else {
          setIsPlaying(false);
          if (onComplete) {
            onComplete();
          }
        }
      } else {
        startPosition.current.copy(endPosition.current);
        startTarget.current.copy(endTarget.current);
        
        const followingKeyframe = keyframes[nextIndex === keyframes.length - 1 ? 0 : nextIndex + 1];
        endPosition.current.set(...followingKeyframe.position);
        endTarget.current.set(...followingKeyframe.target);
      }
    }
  });

  return null;
}

export function useCinematicCamera() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentKeyframe, setCurrentKeyframe] = useState(0);

  const play = () => setIsPlaying(true);
  const pause = () => setIsPlaying(false);
  const reset = () => {
    setIsPlaying(false);
    setCurrentKeyframe(0);
  };

  return {
    isPlaying,
    currentKeyframe,
    play,
    pause,
    reset,
    setCurrentKeyframe,
  };
}
