import PageLoad from '../motion/PageLoad';
import { StaggerContainer, StaggerItem } from '../motion/Stagger';
import Interactive from '../motion/Interactive';
import TypewriterText from '../motion/TypewriterText';
import Button from '../common/Button';
import { Button as MovingBorderButton } from '../ui/moving-border';

interface HeroContentProps {
  badgeText: string;
  badgeVariant?: 'primary' | 'secondary' | 'star';
}

export default function HeroContent({ badgeText, badgeVariant = 'primary' }: HeroContentProps) {
  const badgeClasses = {
    primary: 'bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-300 border-blue-200 dark:border-blue-700',
    secondary: 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700',
    star: 'bg-amber-50 dark:bg-amber-900 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-700',
  };

  return (
    <div className="space-y-4 w-full overflow-visible px-1 sm:px-0">
      {/* Badge with bounce entrance */}
      <PageLoad delay={0.02} direction="down">
        <Interactive hover={{ scale: 1.05 }} tap={{ scale: 0.95 }}>
          <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-[10px] sm:text-xs font-semibold uppercase tracking-wide border ${badgeClasses[badgeVariant]}`}>
            {badgeText}
          </span>
        </Interactive>
      </PageLoad>

      {/* Headline with entry animation but static text */}
      <PageLoad delay={0.05} direction="up">
        <h1 className="text-2xl xs:text-3xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-slate-900 dark:text-slate-100 m-0">
          Automatiza tu <span className="text-blue-600">contabilidad</span> y conecta con el <span className="text-blue-600">SAT</span>
        </h1>
      </PageLoad>

      {/* Subtitle with fade-up */}
      <PageLoad delay={0.08} direction="up">
        <p className="text-base sm:text-xl text-slate-600 dark:text-slate-300 leading-relaxed">
          Descarga automática de XML, validación de facturas y conciliación bancaria en una sola plataforma.
          Ahorra tiempo y evita errores fiscales.
        </p>
      </PageLoad>

      {/* CTA Buttons with staggered entrance */}
      <StaggerContainer staggerDelay={0.05}>
        <div className="flex flex-col sm:flex-row gap-4">
          <StaggerItem className="w-full sm:w-auto">
            <MovingBorderButton
              as="a"
              href="#contact"
              borderRadius="9999px"
              className="w-full sm:w-auto justify-center px-8 py-3.5 text-lg font-bold"
            >
              Solicitar Demo Gratuita
            </MovingBorderButton>
          </StaggerItem>

          <StaggerItem className="w-full sm:w-auto">
            <Button
              href="#features"
              variant="outline"
              size="lg"
              animated={false}
              className="w-full sm:w-auto justify-center"
            >
              Ver Características
            </Button>
          </StaggerItem>
        </div>
      </StaggerContainer>

      {/* Trust Indicators with staggered fade-in */}
      <StaggerContainer staggerDelay={0.04}>
        <div className="flex flex-wrap items-center gap-y-3 gap-x-4 sm:gap-x-6">
          <StaggerItem>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-blue-600 dark:text-blue-400">verified</span>
              <span className="text-sm text-slate-600 dark:text-slate-400">100% Cumplimiento SAT</span>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-blue-600 dark:text-blue-400">lock</span>
              <span className="text-sm text-slate-600 dark:text-slate-400">Datos Seguros</span>
            </div>
          </StaggerItem>

          <StaggerItem>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-blue-600 dark:text-blue-400">support_agent</span>
              <span className="text-sm text-slate-600 dark:text-slate-400">Soporte 24/7</span>
            </div>
          </StaggerItem>
        </div>
      </StaggerContainer>
    </div>
  );
}
