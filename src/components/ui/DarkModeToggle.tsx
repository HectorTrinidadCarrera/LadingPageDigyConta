import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function DarkModeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const htmlElement = document.documentElement;
    const currentlyDark = htmlElement.classList.contains('dark');
    setIsDark(currentlyDark);
  }, []);

  const toggleTheme = () => {
    const htmlElement = document.documentElement;
    const newIsDark = !isDark;
    
    // Desactivar transiciones para que el cambio sea instantáneo y no consuma CPU
    htmlElement.classList.add('disable-transitions');
    
    if (newIsDark) {
      htmlElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      htmlElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
    
    // Actualizar el estado de React
    setIsDark(newIsDark);

    // Re-activar transiciones después de un repaint
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        htmlElement.classList.remove('disable-transitions');
      });
    });
  };

  // Evitar flash of wrong theme
  if (!mounted) {
    return <div className="w-10 h-10" />;
  }

  return (
    <motion.button
      onClick={toggleTheme}
      className="relative w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-600 transition-colors duration-150 border border-slate-300 dark:border-slate-600"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.1 }}
      aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      title={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
    >
      {/* Icono Sol (modo claro) - cuando NO está en dark mode */}
      <motion.span
        className="material-symbols-outlined absolute text-xl"
        initial={false}
        animate={{
          scale: isDark ? 0 : 1,
          rotate: isDark ? 180 : 0,
          opacity: isDark ? 0 : 1
        }}
        transition={{ duration: 0.15, ease: [0.4, 0, 0.2, 1] }}
      >
        light_mode
      </motion.span>

      {/* Icono Luna (modo oscuro) - cuando SÍ está en dark mode */}
      <motion.span
        className="material-symbols-outlined absolute text-xl"
        initial={false}
        animate={{
          scale: isDark ? 1 : 0,
          rotate: isDark ? 0 : -180,
          opacity: isDark ? 1 : 0
        }}
        transition={{ duration: 0.15, ease: [0.4, 0, 0.2, 1] }}
      >
        dark_mode
      </motion.span>
    </motion.button>
  );
}
