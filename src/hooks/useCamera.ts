import { useState, useCallback } from 'react';
import * as THREE from 'three';

export type CameraMode = 'orbit' | 'fly' | 'fixed' | 'cinematic';
export type CameraPreset = 'default' | 'top' | 'front' | 'side' | 'isometric';

export interface CameraState {
  mode: CameraMode;
  preset: CameraPreset | null;
  autoRotate: boolean;
  autoRotateSpeed: number;
  enableDamping: boolean;
  dampingFactor: number;
  enableZoom: boolean;
  enablePan: boolean;
  enableRotate: boolean;
  minDistance: number;
  maxDistance: number;
  position: [number, number, number];
  target: [number, number, number];
}

export interface CameraControls {
  state: CameraState;
  setMode: (mode: CameraMode) => void;
  setPreset: (preset: CameraPreset) => void;
  toggleAutoRotate: () => void;
  setAutoRotateSpeed: (speed: number) => void;
  setPosition: (position: [number, number, number]) => void;
  setTarget: (target: [number, number, number]) => void;
  toggleZoom: () => void;
  togglePan: () => void;
  toggleRotate: () => void;
  setDistanceRange: (min: number, max: number) => void;
  reset: () => void;
  saveState: () => void;
  restoreState: () => void;
}

const DEFAULT_STATE: CameraState = {
  mode: 'orbit',
  preset: null,
  autoRotate: false,
  autoRotateSpeed: 1,
  enableDamping: true,
  dampingFactor: 0.05,
  enableZoom: true,
  enablePan: true,
  enableRotate: true,
  minDistance: 2,
  maxDistance: 50,
  position: [5, 5, 5],
  target: [0, 0, 0],
};

export function useCamera(initialState?: Partial<CameraState>): CameraControls {
  const [state, setState] = useState<CameraState>({
    ...DEFAULT_STATE,
    ...initialState,
  });
  const [savedState, setSavedState] = useState<CameraState | null>(null);

  const setMode = useCallback((mode: CameraMode) => {
    setState(prev => ({ ...prev, mode }));
  }, []);

  const setPreset = useCallback((preset: CameraPreset) => {
    setState(prev => ({ ...prev, preset }));
  }, []);

  const toggleAutoRotate = useCallback(() => {
    setState(prev => ({ ...prev, autoRotate: !prev.autoRotate }));
  }, []);

  const setAutoRotateSpeed = useCallback((speed: number) => {
    setState(prev => ({ ...prev, autoRotateSpeed: speed }));
  }, []);

  const setPosition = useCallback((position: [number, number, number]) => {
    setState(prev => ({ ...prev, position }));
  }, []);

  const setTarget = useCallback((target: [number, number, number]) => {
    setState(prev => ({ ...prev, target }));
  }, []);

  const toggleZoom = useCallback(() => {
    setState(prev => ({ ...prev, enableZoom: !prev.enableZoom }));
  }, []);

  const togglePan = useCallback(() => {
    setState(prev => ({ ...prev, enablePan: !prev.enablePan }));
  }, []);

  const toggleRotate = useCallback(() => {
    setState(prev => ({ ...prev, enableRotate: !prev.enableRotate }));
  }, []);

  const setDistanceRange = useCallback((min: number, max: number) => {
    setState(prev => ({ ...prev, minDistance: min, maxDistance: max }));
  }, []);

  const reset = useCallback(() => {
    setState({ ...DEFAULT_STATE, ...initialState });
  }, [initialState]);

  const saveState = useCallback(() => {
    setSavedState(state);
  }, [state]);

  const restoreState = useCallback(() => {
    if (savedState) {
      setState(savedState);
    }
  }, [savedState]);

  return {
    state,
    setMode,
    setPreset,
    toggleAutoRotate,
    setAutoRotateSpeed,
    setPosition,
    setTarget,
    toggleZoom,
    togglePan,
    toggleRotate,
    setDistanceRange,
    reset,
    saveState,
    restoreState,
  };
}

export function useCameraPosition() {
  const [position, setPosition] = useState<THREE.Vector3>(new THREE.Vector3(5, 5, 5));
  const [target, setTarget] = useState<THREE.Vector3>(new THREE.Vector3(0, 0, 0));

  const updatePosition = useCallback((newPosition: THREE.Vector3, newTarget: THREE.Vector3) => {
    setPosition(newPosition.clone());
    setTarget(newTarget.clone());
  }, []);

  return {
    position,
    target,
    updatePosition,
  };
}
