import { useCallback, useRef } from 'react';
import { animate } from 'framer-motion';

interface SmoothScrollConfig {
  headerOffset?: number;
  duration?: number;
  easing?: 'linear' | 'easeIn' | 'easeOut' | 'easeInOut' | 'circIn' | 'circOut' | 'circInOut' | 'backIn' | 'backOut' | 'backInOut' | 'anticipate';
}

interface ScrollToOptions {
  target: string | HTMLElement;
  offset?: number;
  duration?: number;
  easing?: SmoothScrollConfig['easing'];
  onComplete?: () => void;
}

export function useSmoothScroll({
  headerOffset = 80,
  duration = 0.8,
  easing = 'easeInOut',
}: SmoothScrollConfig = {}) {
  const animationRef = useRef<{ stop: () => void } | null>(null);

  const prefersReducedMotion = useCallback(() => {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const getTargetElement = useCallback((target: string | HTMLElement): HTMLElement | null => {
    if (typeof target === 'string') {
      const selector = target.startsWith('#') ? target : `#${target}`;
      return document.querySelector(selector);
    }
    return target;
  }, []);

  const scrollTo = useCallback(
    ({
      target,
      offset = headerOffset,
      duration: customDuration = duration,
      easing: customEasing = easing,
      onComplete,
    }: ScrollToOptions) => {
      const element = getTargetElement(target);
      if (!element) {
        console.warn(`Scroll target not found: ${target}`);
        return;
      }

      const targetPosition = element.getBoundingClientRect().top + window.scrollY - offset;
      const startPosition = window.scrollY;
      const distance = targetPosition - startPosition;

      if (animationRef.current) {
        animationRef.current.stop();
      }

      if (prefersReducedMotion()) {
        window.scrollTo({
          top: targetPosition,
          behavior: 'auto',
        });
        onComplete?.();
        return;
      }

      animationRef.current = animate(0, 1, {
        duration: customDuration,
        ease: customEasing,
        onUpdate: (progress) => {
          window.scrollTo({
            top: startPosition + distance * progress,
            behavior: 'auto',
          });
        },
        onComplete: () => {
          animationRef.current = null;
          onComplete?.();
        },
      });
    },
    [headerOffset, duration, easing, getTargetElement, prefersReducedMotion]
  );

  const scrollToTop = useCallback(
    (customDuration?: number, onComplete?: () => void) => {
      const startPosition = window.scrollY;

      if (animationRef.current) {
        animationRef.current.stop();
      }

      if (prefersReducedMotion()) {
        window.scrollTo({
          top: 0,
          behavior: 'auto',
        });
        onComplete?.();
        return;
      }

      animationRef.current = animate(0, 1, {
        duration: customDuration ?? duration,
        ease: easing,
        onUpdate: (progress) => {
          window.scrollTo({
            top: startPosition * (1 - progress),
            behavior: 'auto',
          });
        },
        onComplete: () => {
          animationRef.current = null;
          onComplete?.();
        },
      });
    },
    [duration, easing, prefersReducedMotion]
  );

  const scrollToSection = useCallback(
    (sectionId: string, customOffset?: number) => {
      scrollTo({
        target: sectionId,
        offset: customOffset,
      });
    },
    [scrollTo]
  );

  const stopScrolling = useCallback(() => {
    if (animationRef.current) {
      animationRef.current.stop();
      animationRef.current = null;
    }
  }, []);

  return {
    scrollTo,
    scrollToTop,
    scrollToSection,
    stopScrolling,
    prefersReducedMotion: prefersReducedMotion(),
  };
}
