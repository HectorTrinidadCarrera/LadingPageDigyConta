import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { type ReactNode, useState } from 'react';

interface ScrollHeaderProps {
  children: ReactNode;
}

export default function ScrollHeader({ children }: ScrollHeaderProps) {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  // Detect scroll direction and hide/show header
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = lastScrollY;

    // Is scrolled?
    setIsScrolled(latest > 20);

    // Hide when scrolling down past 100px
    // Show when scrolling up or at top
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }

    setLastScrollY(latest);
  });

  return (
    <motion.header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 flex justify-center transition-all duration-300 pointer-events-auto",
        isScrolled 
          ? "bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200 dark:border-white/10 shadow-lg py-1" 
          : "bg-transparent py-4"
      )}
      initial={{ y: -100, opacity: 0 }}
      animate={{
        y: hidden ? -100 : 0,
        opacity: hidden ? 0 : 1,
      }}
      transition={{
        duration: 0.3,
        ease: "easeInOut",
      }}
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-10">
        <div className="w-full flex items-center justify-between">
          {children}
        </div>
      </div>
    </motion.header>
  );
}

// Helper to use cn in this file since it might not be imported
function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}

