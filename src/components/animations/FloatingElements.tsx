import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export interface Particle {
  id: number;
  size: number;
  x: number;
  y: number;
  duration: number;
  delay: number;
  opacity: number;
  color: string;
}

export interface FloatingElementsProps {
  count?: number;
  minSize?: number;
  maxSize?: number;
  minDuration?: number;
  maxDuration?: number;
  colors?: string[];
  className?: string;
  style?: React.CSSProperties;
}

const generateParticles = (
  count: number,
  minSize: number,
  maxSize: number,
  minDuration: number,
  maxDuration: number,
  colors: string[]
): Particle[] => {
  return Array.from({ length: count }, (_, i) => {
    const size = Math.random() * (maxSize - minSize) + minSize;
    return {
      id: i,
      size,
      x: Math.random() * 100,
      y: Math.random() * 100,
      duration: Math.random() * (maxDuration - minDuration) + minDuration,
      delay: Math.random() * 5,
      opacity: Math.random() * 0.5 + 0.2,
      color: colors[Math.floor(Math.random() * colors.length)],
    };
  });
};

export const FloatingElements = ({
  count = 20,
  minSize = 4,
  maxSize = 12,
  minDuration = 10,
  maxDuration = 30,
  colors = ['#FF6B35', '#FFA500', '#FF4500'],
  className = '',
  style = {},
}: FloatingElementsProps) => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    setParticles(generateParticles(count, minSize, maxSize, minDuration, maxDuration, colors));
  }, [count, minSize, maxSize, minDuration, maxDuration, colors]);

  return (
    <div
      className={`fixed inset-0 pointer-events-none overflow-hidden ${className}`}
      style={style}
      aria-hidden="true"
    >
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: particle.color,
            opacity: particle.opacity,
            filter: 'blur(1px)',
            willChange: 'transform',
          }}
          animate={{
            y: [0, -30, 0, 30, 0],
            x: [0, 15, -15, 10, 0],
            scale: [1, 1.2, 0.8, 1.1, 1],
            opacity: [particle.opacity, particle.opacity * 1.5, particle.opacity * 0.5, particle.opacity * 1.2, particle.opacity],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};
