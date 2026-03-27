import { motion } from 'framer-motion';

interface WordStaggerProps {
  children: string;
  delay?: number;
  staggerDelay?: number;
  className?: string;
  highlightWords?: string[]; // Array of words to highlight in blue
}

export default function WordStagger({ 
  children, 
  delay = 0, 
  staggerDelay = 0.08,
  className = '',
  highlightWords = [] 
}: WordStaggerProps) {
  // Split text into words
  const words = children.split(' ');

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { 
        staggerChildren: staggerDelay, 
        delayChildren: delay 
      },
    },
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        damping: 20,
        stiffness: 100,
      },
    },
    hidden: {
      opacity: 0,
      y: 10,
      transition: {
        type: "spring" as const,
        damping: 20,
        stiffness: 100,
      },
    },
  };

  return (
    <motion.h1
      className={className}
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {words.map((word, index) => {
        const isHighlighted = highlightWords.some(hw => 
          word.toLowerCase().includes(hw.toLowerCase())
        );
        
        return (
          <motion.span
            variants={child}
            key={index}
            className={isHighlighted ? 'text-blue-600' : ''}
            style={{ display: 'inline-block', marginRight: '0.25em' }}
          >
            {word}
          </motion.span>
        );
      })}
    </motion.h1>
  );
}
