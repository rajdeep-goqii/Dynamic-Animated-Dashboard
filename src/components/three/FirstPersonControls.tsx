import { useRef, useEffect } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export interface FirstPersonControlsProps {
  movementSpeed?: number;
  lookSpeed?: number;
  lookVertical?: boolean;
  autoForward?: boolean;
  activeLook?: boolean;
  heightSpeed?: boolean;
  heightCoef?: number;
  heightMin?: number;
  heightMax?: number;
  constrainVertical?: boolean;
  verticalMin?: number;
  verticalMax?: number;
}

export default function FirstPersonControls({
  movementSpeed = 1.0,
  lookSpeed = 0.005,
  lookVertical = true,
  autoForward = false,
  activeLook = true,
  heightSpeed = false,
  heightCoef = 1.0,
  heightMin = 0.0,
  heightMax = 1.0,
  constrainVertical = false,
  verticalMin = 0,
  verticalMax = Math.PI,
}: FirstPersonControlsProps) {
  const { camera, gl } = useThree();
  
  const moveForward = useRef(false);
  const moveBackward = useRef(false);
  const moveLeft = useRef(false);
  const moveRight = useRef(false);

  const mouseX = useRef(0);
  const mouseY = useRef(0);
  const lat = useRef(0);
  const lon = useRef(0);

  const lookDirection = useRef(new THREE.Vector3());
  const target = useRef(new THREE.Vector3());

  useEffect(() => {
    const onMouseMove = (event: MouseEvent) => {
      if (!activeLook) return;

      const movementX = event.movementX || 0;
      const movementY = event.movementY || 0;

      mouseX.current -= movementX * 0.002;
      mouseY.current -= movementY * 0.002;
    };

    const onKeyDown = (event: KeyboardEvent) => {
      switch (event.code) {
        case 'KeyW':
        case 'ArrowUp':
          moveForward.current = true;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          moveLeft.current = true;
          break;
        case 'KeyS':
        case 'ArrowDown':
          moveBackward.current = true;
          break;
        case 'KeyD':
        case 'ArrowRight':
          moveRight.current = true;
          break;
      }
    };

    const onKeyUp = (event: KeyboardEvent) => {
      switch (event.code) {
        case 'KeyW':
        case 'ArrowUp':
          moveForward.current = false;
          break;
        case 'KeyA':
        case 'ArrowLeft':
          moveLeft.current = false;
          break;
        case 'KeyS':
        case 'ArrowDown':
          moveBackward.current = false;
          break;
        case 'KeyD':
        case 'ArrowRight':
          moveRight.current = false;
          break;
      }
    };

    const onClick = () => {
      if (!document.pointerLockElement) {
        gl.domElement.requestPointerLock();
      }
    };

    gl.domElement.addEventListener('click', onClick);
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('keyup', onKeyUp);

    return () => {
      gl.domElement.removeEventListener('click', onClick);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('keyup', onKeyUp);
    };
  }, [activeLook, gl.domElement]);

  useFrame((_state, delta) => {
    let actualMoveSpeed = delta * movementSpeed;

    if (heightSpeed) {
      const y = THREE.MathUtils.clamp(camera.position.y, heightMin, heightMax);
      const heightDelta = y - heightMin;
      actualMoveSpeed = delta * (heightDelta * heightCoef);
    }

    lon.current += mouseX.current * lookSpeed;
    if (lookVertical) {
      lat.current -= mouseY.current * lookSpeed;
    }

    lat.current = Math.max(-85, Math.min(85, lat.current));

    let phi = THREE.MathUtils.degToRad(90 - lat.current);
    const theta = THREE.MathUtils.degToRad(lon.current);

    if (constrainVertical) {
      phi = THREE.MathUtils.mapLinear(phi, 0, Math.PI, verticalMin, verticalMax);
    }

    const position = camera.position;

    target.current.setFromSphericalCoords(1, phi, theta).add(position);

    camera.lookAt(target.current);

    camera.getWorldDirection(lookDirection.current);

    const forward = lookDirection.current.clone();
    const right = new THREE.Vector3();
    right.crossVectors(camera.up, forward).normalize();

    if (moveForward.current || autoForward) {
      camera.position.addScaledVector(forward, actualMoveSpeed);
    }
    if (moveBackward.current) {
      camera.position.addScaledVector(forward, -actualMoveSpeed);
    }
    if (moveLeft.current) {
      camera.position.addScaledVector(right, -actualMoveSpeed);
    }
    if (moveRight.current) {
      camera.position.addScaledVector(right, actualMoveSpeed);
    }

    mouseX.current = 0;
    mouseY.current = 0;
  });

  return null;
}
