import { motion } from 'framer-motion';

interface Logo {
  name: string;
  image?: string;
  alt?: string;
  url?: string; // legacy
}

interface InfiniteCarouselProps {
  logos: Logo[];
  speed?: number; // seconds for one loop
}

export default function InfiniteCarousel({ logos, speed = 20 }: InfiniteCarouselProps) {
  // Triple duplication ensures seamless loop even with few items
  const items = [...logos, ...logos, ...logos];

  return (
    <div className="relative w-full overflow-hidden">
      {/* Gradient fade on edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#F4F5FC] dark:from-[#121A3E] to-transparent z-10 pointer-events-none transition-colors duration-200" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#F4F5FC] dark:from-[#121A3E] to-transparent z-10 pointer-events-none transition-colors duration-200" />

      <motion.div
        className="flex gap-16 items-center will-change-transform"
        animate={{ x: ['0%', '-33.333%'] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: 'loop',
            duration: speed,
            ease: 'linear',
          },
        }}
        style={{ width: 'max-content' }}
      >
        {items.map((logo, index) => (
          <div
            key={`${logo.name}-${index}`}
            className="flex-shrink-0 flex items-center justify-center h-12 sm:h-16 lg:h-20 w-32 sm:w-40 lg:w-48 mx-4 sm:mx-6 lg:mx-8 opacity-40 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300"
          >
            {logo.image ? (
              <img
                src={logo.image}
                alt={logo.alt ?? logo.name}
                className="max-h-10 sm:max-h-12 lg:max-h-14 max-w-full object-contain dark:brightness-0 dark:invert opacity-80"
                loading="lazy"
                decoding="async"
              />
            ) : (
              <span className="text-slate-400 dark:text-slate-500 text-sm font-semibold hover:text-slate-700 dark:hover:text-slate-300 transition-colors">
                {logo.name}
              </span>
            )}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
