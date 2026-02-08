import { useRef, useEffect } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export interface FlyControlsProps {
  movementSpeed?: number;
  rollSpeed?: number;
  dragToLook?: boolean;
  autoForward?: boolean;
}

export default function FlyControls({
  movementSpeed = 1.0,
  rollSpeed = 0.005,
  dragToLook = false,
  autoForward = false,
}: FlyControlsProps) {
  const { camera, gl } = useThree();
  const moveState = useRef({
    forward: 0,
    back: 0,
    left: 0,
    right: 0,
    up: 0,
    down: 0,
    pitchUp: 0,
    pitchDown: 0,
    yawLeft: 0,
    yawRight: 0,
    rollLeft: 0,
    rollRight: 0,
  });

  const moveVector = useRef(new THREE.Vector3());
  const rotationVector = useRef(new THREE.Vector3());
  const tmpQuaternion = useRef(new THREE.Quaternion());
  const mouseStatus = useRef(0);
  const mouseX = useRef(0);
  const mouseY = useRef(0);

  useEffect(() => {
    const updateMovementVector = () => {
      const state = moveState.current;
      moveVector.current.x = (-state.left + state.right);
      moveVector.current.y = (-state.down + state.up);
      moveVector.current.z = (-state.forward + state.back);
    };

    const updateRotationVector = () => {
      const state = moveState.current;
      rotationVector.current.x = (-state.pitchDown + state.pitchUp);
      rotationVector.current.y = (-state.yawRight + state.yawLeft);
      rotationVector.current.z = (-state.rollRight + state.rollLeft);
    };

    const keydown = (event: KeyboardEvent) => {
      const state = moveState.current;
      
      switch (event.code) {
        case 'KeyW': state.forward = 1; break;
        case 'KeyS': state.back = 1; break;
        case 'KeyA': state.left = 1; break;
        case 'KeyD': state.right = 1; break;
        case 'KeyR': state.up = 1; break;
        case 'KeyF': state.down = 1; break;
        case 'ArrowUp': state.pitchUp = 1; break;
        case 'ArrowDown': state.pitchDown = 1; break;
        case 'ArrowLeft': state.yawLeft = 1; break;
        case 'ArrowRight': state.yawRight = 1; break;
        case 'KeyQ': state.rollLeft = 1; break;
        case 'KeyE': state.rollRight = 1; break;
      }
      
      updateMovementVector();
      updateRotationVector();
    };

    const keyup = (event: KeyboardEvent) => {
      const state = moveState.current;
      
      switch (event.code) {
        case 'KeyW': state.forward = 0; break;
        case 'KeyS': state.back = 0; break;
        case 'KeyA': state.left = 0; break;
        case 'KeyD': state.right = 0; break;
        case 'KeyR': state.up = 0; break;
        case 'KeyF': state.down = 0; break;
        case 'ArrowUp': state.pitchUp = 0; break;
        case 'ArrowDown': state.pitchDown = 0; break;
        case 'ArrowLeft': state.yawLeft = 0; break;
        case 'ArrowRight': state.yawRight = 0; break;
        case 'KeyQ': state.rollLeft = 0; break;
        case 'KeyE': state.rollRight = 0; break;
      }
      
      updateMovementVector();
      updateRotationVector();
    };

    const mousedown = (event: MouseEvent) => {
      if (dragToLook) {
        mouseStatus.current = 1;
      } else {
        switch (event.button) {
          case 0: moveState.current.forward = 1; break;
          case 2: moveState.current.back = 1; break;
        }
        updateMovementVector();
      }
    };

    const mouseup = (event: MouseEvent) => {
      if (dragToLook) {
        mouseStatus.current = 0;
      } else {
        switch (event.button) {
          case 0: moveState.current.forward = 0; break;
          case 2: moveState.current.back = 0; break;
        }
        updateMovementVector();
      }
    };

    const mousemove = (event: MouseEvent) => {
      if (!dragToLook || mouseStatus.current > 0) {
        const container = gl.domElement;
        const halfWidth = container.clientWidth / 2;
        const halfHeight = container.clientHeight / 2;

        mouseX.current = ((event.pageX - container.offsetLeft - halfWidth) / halfWidth);
        mouseY.current = ((event.pageY - container.offsetTop - halfHeight) / halfHeight);
      }
    };

    window.addEventListener('keydown', keydown);
    window.addEventListener('keyup', keyup);
    gl.domElement.addEventListener('mousedown', mousedown);
    gl.domElement.addEventListener('mouseup', mouseup);
    gl.domElement.addEventListener('mousemove', mousemove);

    return () => {
      window.removeEventListener('keydown', keydown);
      window.removeEventListener('keyup', keyup);
      gl.domElement.removeEventListener('mousedown', mousedown);
      gl.domElement.removeEventListener('mouseup', mouseup);
      gl.domElement.removeEventListener('mousemove', mousemove);
    };
  }, [dragToLook, gl.domElement]);

  useFrame((_state, delta) => {
    const moveMult = delta * movementSpeed;
    const rotMult = delta * rollSpeed;

    camera.translateX(moveVector.current.x * moveMult);
    camera.translateY(moveVector.current.y * moveMult);
    camera.translateZ(moveVector.current.z * moveMult);

    tmpQuaternion.current.set(
      rotationVector.current.x * rotMult,
      rotationVector.current.y * rotMult,
      rotationVector.current.z * rotMult,
      1
    ).normalize();

    camera.quaternion.multiply(tmpQuaternion.current);

    if (dragToLook && mouseStatus.current > 0) {
      const rotX = mouseY.current * rotMult * 2;
      const rotY = mouseX.current * rotMult * 2;

      tmpQuaternion.current.set(rotX, rotY, 0, 1).normalize();
      camera.quaternion.multiply(tmpQuaternion.current);
    }

    if (autoForward) {
      camera.translateZ(-moveMult);
    }
  });

  return null;
}
