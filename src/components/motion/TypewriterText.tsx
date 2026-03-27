import { motion } from 'framer-motion';
import { useState, useEffect, useRef, useCallback } from 'react';

interface TypewriterTextProps {
  text: string;
  delay?: number;
  speed?: number; // milliseconds per character
  className?: string;
  highlightWords?: string[]; // Words to highlight in blue
  onComplete?: () => void;
  withShimmer?: boolean; // kept for API compatibility, no longer creates extra DOM
  animated?: boolean;
}

export default function TypewriterText({
  text,
  delay = 0,
  speed = 50,
  className = '',
  highlightWords = [],
  animated = true,
  onComplete,
}: TypewriterTextProps) {
  const [displayedText, setDisplayedText] = useState(animated ? '' : text);
  const [isDone, setIsDone] = useState(!animated);
  const indexRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const tick = useCallback(() => {
    if (indexRef.current < text.length) {
      indexRef.current += 1;
      setDisplayedText(text.slice(0, indexRef.current));
      timerRef.current = setTimeout(tick, speed);
    } else {
      setIsDone(true);
      onComplete?.();
    }
  }, [text, speed, onComplete]);

  useEffect(() => {
    if (!animated) {
      setDisplayedText(text);
      setIsDone(true);
      return;
    }

    indexRef.current = 0;
    setDisplayedText('');
    setIsDone(false);

    const startTimer = setTimeout(() => {
      timerRef.current = setTimeout(tick, speed);
    }, delay * 1000);

    return () => {
      clearTimeout(startTimer);
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [text, delay, speed, tick, animated]);

  // Render words with optional highlight
  const renderWords = () => {
    if (!highlightWords.length) return displayedText;

    const words = displayedText.split(' ');
    return words.map((word, i) => {
      const isHighlighted = highlightWords.some(hw =>
        word.toLowerCase().includes(hw.toLowerCase())
      );
      return (
        <span
          key={i}
          className={isHighlighted ? 'text-blue-600 font-extrabold' : undefined}
          style={
            isHighlighted
              /* ? { textShadow: '0 0 20px rgba(37, 99, 235, 0.3)' } */
              ? {}
              : undefined
          }
        >
          {word}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      );
    });
  };

  return (
    <motion.h1
      className={`${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {renderWords()}
      {!isDone && (
        <motion.span
          className="inline-block w-0.5 h-[0.9em] bg-blue-600 ml-1 align-middle"
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.8, repeat: Infinity, repeatType: 'reverse' }}
        />
      )}
    </motion.h1>
  );
}
