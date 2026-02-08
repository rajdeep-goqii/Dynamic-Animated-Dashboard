import { useState, useEffect, useRef } from 'react';

export interface UseTypewriterOptions {
  text: string;
  speed?: number;
  delay?: number;
  onComplete?: () => void;
}

export const useTypewriter = ({
  text,
  speed = 30,
  delay = 0,
  onComplete,
}: UseTypewriterOptions) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const currentIndexRef = useRef(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => {
    // Cleanup function
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    const currentIndex = currentIndexRef.current;

    // Initial delay before starting
    if (currentIndex === 0 && delay > 0 && text.length > 0) {
      timeoutRef.current = setTimeout(() => {
        currentIndexRef.current = 1;
        setDisplayedText(text.slice(0, 1));
      }, delay);
      return;
    }

    // Continue typing
    if (currentIndex > 0 && currentIndex < text.length) {
      timeoutRef.current = setTimeout(() => {
        currentIndexRef.current = currentIndex + 1;
        setDisplayedText(text.slice(0, currentIndex + 1));
      }, speed);
      return;
    }

    // Mark as complete when done
    if (currentIndex >= text.length && text.length > 0 && !isComplete) {
      timeoutRef.current = setTimeout(() => {
        setIsComplete(true);
        onComplete?.();
      }, 0);
    }
  }, [displayedText, text, speed, delay, isComplete, onComplete]);

  return {
    displayedText,
    isComplete,
  };
};
