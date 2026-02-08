import { useState, useEffect } from 'react';

export interface UseTypewriterOptions {
  text: string;
  speed?: number;
}

export const useTypewriter = ({
  text,
  speed = 50,
}: UseTypewriterOptions) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setDisplayedText('');
    setIsComplete(false);
    
    if (!text) {
      return;
    }

    let currentIndex = 0;
    
    const typeNextChar = () => {
      if (currentIndex < text.length) {
        setDisplayedText(text.slice(0, currentIndex + 1));
        currentIndex++;
      } else {
        setIsComplete(true);
      }
    };

    const intervalId = setInterval(typeNextChar, speed);

    return () => {
      clearInterval(intervalId);
    };
  }, [text, speed]);

  return {
    displayedText,
    isComplete,
  };
};
