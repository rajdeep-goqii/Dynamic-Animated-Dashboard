export type EasingFunction = 
  | 'linear'
  | 'ease'
  | 'ease-in'
  | 'ease-out'
  | 'ease-in-out'
  | 'cubic-bezier';

export type AnimationDirection = 'normal' | 'reverse' | 'alternate' | 'alternate-reverse';

export type AnimationFillMode = 'none' | 'forwards' | 'backwards' | 'both';

export type AnimationPlayState = 'running' | 'paused';

export interface AnimationTiming {
  duration: number;
  delay?: number;
  easing?: EasingFunction;
  iterations?: number | 'infinite';
  direction?: AnimationDirection;
  fillMode?: AnimationFillMode;
}

export interface AnimationConfig {
  enabled: boolean;
  timing: AnimationTiming;
  stagger?: number;
  threshold?: number;
}

export interface TransitionConfig {
  property: string | string[];
  duration: number;
  delay?: number;
  easing?: EasingFunction;
}

export interface SpringConfig {
  tension: number;
  friction: number;
  mass?: number;
  velocity?: number;
  clamp?: boolean;
}

export interface KeyframeConfig {
  offset: number;
  [property: string]: string | number | boolean | undefined;
}

export interface AnimationState {
  isAnimating: boolean;
  progress: number;
  playState: AnimationPlayState;
  currentIteration?: number;
}

export interface ScrollAnimationConfig {
  trigger?: string | Element;
  start?: string | number;
  end?: string | number;
  scrub?: boolean | number;
  pin?: boolean;
  markers?: boolean;
}

export interface StaggerConfig {
  amount: number;
  from?: 'start' | 'end' | 'center' | number;
  ease?: EasingFunction;
  grid?: [number, number];
  axis?: 'x' | 'y';
}
