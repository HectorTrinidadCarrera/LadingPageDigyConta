import { motion } from 'framer-motion';

interface GradientRevealTextProps {
  children: string;
  delay?: number;
  duration?: number;
  className?: string;
  highlightWords?: string[];
}

export default function GradientRevealText({ 
  children, 
  delay = 0, 
  duration = 1.5,
  className = '',
  highlightWords = []
}: GradientRevealTextProps) {
  // Split text into words
  const words = children.split(' ');

  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: delay,
      },
    },
  };

  const wordVariant = {
    hidden: { 
      opacity: 0, 
      y: 20,
      filter: 'blur(8px)',
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.5,
        ease: [0.25, 0.4, 0.25, 1] as const,
      },
    },
  };

  return (
    <motion.h1
      className={`${className} relative`}
      variants={container}
      initial="hidden"
      animate="visible"
    >
      {/* Gradient shimmer effect */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-30 pointer-events-none"
        animate={{
          x: ['-200%', '200%'],
        }}
        transition={{
          duration: duration,
          delay: delay + 0.2,
          ease: 'easeInOut',
        }}
        style={{
          backgroundSize: '200% 100%',
        }}
      />
      
      {/* Words with stagger */}
      {words.map((word, index) => {
        const isHighlighted = highlightWords.some(hw => 
          word.toLowerCase().includes(hw.toLowerCase())
        );
        
        return (
          <motion.span
            key={index}
            variants={wordVariant}
            className={`inline-block mr-[0.25em] ${
              isHighlighted 
                ? 'text-blue-600 font-extrabold' 
                : ''
            }`}
            style={{
              textShadow: isHighlighted 
                ? '0 0 20px rgba(37, 99, 235, 0.3)' 
                : 'none',
            }}
          >
            {word}
          </motion.span>
        );
      })}
    </motion.h1>
  );
}
