import { motion, type HTMLMotionProps } from 'framer-motion';
import { type ReactNode } from 'react';

interface InteractiveProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: ReactNode;
  hover?: {
    scale?: number;
    y?: number;
    rotate?: number;
  };
  tap?: {
    scale?: number;
  };
}

export default function Interactive({
  children,
  hover = { scale: 1.02, y: -2 },
  tap = { scale: 0.98 },
  ...props
}: InteractiveProps) {
  return (
    <motion.div
      whileHover={hover}
      whileTap={tap}
      transition={{
        type: 'spring',
        stiffness: 400,
        damping: 17,
      }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
