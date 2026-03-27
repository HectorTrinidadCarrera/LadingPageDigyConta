import { motion } from 'framer-motion';
import FadeIn from '../motion/FadeIn';
import { StaggerContainer, StaggerItem } from '../motion/Stagger';
import InfiniteCarousel from '../motion/InfiniteCarousel';

interface SocialProofProps {
  stats: {
    users: string;
    companies: string;
    xmlProcessed: string;
  };
  logos: Array<{ name: string; image?: string; alt?: string; url?: string }>;
}

export default function SocialProofContent({ stats, logos }: SocialProofProps) {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      {/* Stats */}
      <div className="text-center mb-12">
        <FadeIn>
          <p className="text-slate-600 dark:text-slate-400 text-sm font-medium uppercase tracking-wide mb-6 transition-colors duration-200">
            Confiado por más de {stats.users} contadores
          </p>
        </FadeIn>
        
        <StaggerContainer staggerDelay={0.06}>
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            <StaggerItem>
              <motion.div
                className="cursor-default"
                whileHover={{ scale: 1.05 }}
              >
                <motion.div 
                  className="text-3xl font-bold text-blue-600 dark:text-blue-400 transition-colors duration-200"
                >
                  {stats.users}
                </motion.div>
                <div className="text-sm text-slate-600 dark:text-slate-400 mt-1 transition-colors duration-200">Usuarios Activos</div>
              </motion.div>
            </StaggerItem>
            
            <StaggerItem>
              <motion.div
                className="cursor-default"
                whileHover={{ scale: 1.05 }}
              >
                <motion.div 
                  className="text-3xl font-bold text-blue-600 dark:text-blue-400 transition-colors duration-200"
                >
                  {stats.companies}
                </motion.div>
                <div className="text-sm text-slate-600 dark:text-slate-400 mt-1 transition-colors duration-200">Empresas</div>
              </motion.div>
            </StaggerItem>
            
            <StaggerItem>
              <motion.div
                className="cursor-default"
                whileHover={{ scale: 1.05 }}
              >
                <motion.div 
                  className="text-3xl font-bold text-blue-600 dark:text-blue-400 transition-colors duration-200"
                >
                  {stats.xmlProcessed}
                </motion.div>
                <div className="text-sm text-slate-600 dark:text-slate-400 mt-1 transition-colors duration-200">XML Procesados</div>
              </motion.div>
            </StaggerItem>
          </div>
        </StaggerContainer>
      </div>
      
      {/* Logo Carousel */}
      <div className="relative">
        <FadeIn delay={0.1}>
          <p className="text-slate-500 dark:text-slate-400 text-xs font-medium uppercase tracking-wide text-center mb-8 transition-colors duration-200">
            Utilizado por despachos líderes
          </p>
        </FadeIn>
        
        <FadeIn delay={0.15}>
          <InfiniteCarousel logos={logos} speed={25} />
        </FadeIn>
      </div>
    </div>
  );
}
