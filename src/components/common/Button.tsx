import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface ButtonProps {
  href?: string;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  type?: 'button' | 'submit';
  children: ReactNode;
  animated?: boolean; // Nueva prop para controlar el efecto de pulso
}

export default function Button({
  href,
  variant = 'primary',
  size = 'md',
  className = '',
  type = 'button',
  children,
  animated = true
}: ButtonProps) {
  const baseClasses = 'inline-flex items-center justify-center font-semibold rounded-full transition-all duration-200 focus:outline-none focus:ring-4 relative overflow-hidden';

  const variantClasses = {
    primary: 'bg-[#29ABE2] text-white hover:brightness-105 focus:ring-[#29ABE2]/20 shadow-sm hover:shadow-md',
    secondary: 'bg-slate-900 text-white hover:bg-slate-800 focus:ring-slate-200 shadow-sm hover:shadow-md',
    outline: 'bg-white text-slate-900 border-2 border-slate-900 hover:bg-slate-50 focus:ring-slate-200'
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };

  const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  const MotionElement = href ? motion.a : motion.button;

  return (
    <MotionElement
      href={href as any}
      type={!href ? type : undefined}
      className={combinedClasses}
      whileHover={{
        scale: 1.02,
        transition: { duration: 0.2 }
      }}
      whileTap={{
        scale: 0.98
      }}
    >
      {/* Efecto de pulso de color en el fondo */}
      {animated && variant === 'primary' && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-[#29ABE2] via-[#47D8FB] to-[#29ABE2] opacity-0 rounded-full"
          animate={{
            opacity: [0, 0.3, 0],
            scale: [1, 1.05, 1]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      )}
      
      {animated && variant === 'secondary' && (
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-slate-700 via-slate-800 to-slate-900 opacity-0 rounded-full"
          animate={{
            opacity: [0, 0.4, 0],
            scale: [1, 1.05, 1]
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
        />
      )}

      {/* Contenido del botón */}
      <span className="relative z-10">{children}</span>
    </MotionElement>
  );
}
