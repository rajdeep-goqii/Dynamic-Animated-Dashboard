import { memo } from 'react';

interface Ripple {
  x: number;
  y: number;
  id: number;
}

interface RippleEffectProps {
  ripples: Ripple[];
  color?: string;
}

export const RippleEffect = memo(({ ripples, color = 'bg-white/30' }: RippleEffectProps) => {
  return (
    <>
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className={`absolute rounded-full ${color} animate-ripple pointer-events-none`}
          style={{
            left: ripple.x,
            top: ripple.y,
            width: 0,
            height: 0,
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}
    </>
  );
});

RippleEffect.displayName = 'RippleEffect';

export default RippleEffect;
