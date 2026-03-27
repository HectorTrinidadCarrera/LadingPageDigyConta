import { motion } from 'framer-motion';
import type { ReactNode } from 'react';
import Button from '../common/Button';

interface PricingCardProps {
  name: string;
  badge?: string;
  price: string;
  currency: string;
  period: string;
  description: string;
  features: string[];
  ctaText: string;
  ctaLink: string;
  note?: string;
}

export default function PricingCard({
  name,
  badge,
  price,
  currency,
  period,
  description,
  features,
  ctaText,
  ctaLink,
  note
}: PricingCardProps) {
  return (
    <div className="relative">
      {/* Popular badge positioned outside */}
      {badge && (
        <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-10">
          <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold bg-blue-600 dark:bg-blue-700 text-white shadow-lg transition-colors duration-200">
            {badge}
          </span>
        </div>
      )}
      
      <motion.div
        className="relative bg-white dark:bg-slate-800 rounded-3xl border-2 border-blue-600 dark:border-blue-500 shadow-xl p-8 sm:p-10 transition-colors duration-200"
        whileHover={{
          scale: 1.02,
          boxShadow: '0 25px 50px -12px rgba(37, 99, 235, 0.25)',
          borderColor: 'rgb(59, 130, 246)',
          transition: {
            duration: 0.3,
            ease: [0.4, 0.0, 0.2, 1]
          }
        }}
        whileTap={{
          scale: 0.98
        }}
      >
        {/* Header */}
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mb-2 transition-colors duration-200">{name}</h3>
          <p className="text-slate-600 dark:text-slate-300 transition-colors duration-200">{description}</p>
        </div>
        
        {/* Price */}
        <div className="text-center mb-8">
          <div className="flex items-baseline justify-center gap-1">
            <span className="text-slate-600 dark:text-slate-400 text-xl font-medium transition-colors duration-200">$</span>
            <span className="text-6xl font-bold text-slate-900 dark:text-slate-100 transition-colors duration-200">{price}</span>
            <span className="text-slate-600 dark:text-slate-400 text-xl font-medium transition-colors duration-200">{currency}</span>
          </div>
          <p className="text-slate-500 dark:text-slate-400 mt-2 transition-colors duration-200">por {period}</p>
        </div>
        
        {/* CTA */}
        <div className="mb-8">
          <Button
            href={ctaLink}
            variant="primary"
            size="lg"
            className="w-full"
            animated={true}
          >
            {ctaText}
          </Button>
        </div>
        
        {/* Features List */}
        <div className="space-y-4 mb-8">
          {features.map((feature, index) => (
            <div key={index} className="flex items-start gap-3">
              <span className="material-symbols-outlined text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5 text-xl transition-colors duration-200">
                check_circle
              </span>
              <span className="text-slate-700 dark:text-slate-300 transition-colors duration-200">{feature}</span>
            </div>
          ))}
        </div>
        
        {/* Note */}
        {note && (
          <div className="pt-6 border-t border-slate-200 dark:border-slate-700 transition-colors duration-200">
            <p className="text-sm text-slate-500 dark:text-slate-400 text-center transition-colors duration-200">{note}</p>
          </div>
        )}
      </motion.div>
    </div>
  );
}
