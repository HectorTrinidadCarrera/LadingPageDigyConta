import { motion } from 'framer-motion';

interface InputProps {
  type?: 'text' | 'email' | 'tel' | 'number';
  name: string;
  label: string;
  placeholder?: string;
  required?: boolean;
  className?: string;
}

export default function Input({
  type = 'text',
  name,
  label,
  placeholder = '',
  required = false,
  className = ''
}: InputProps) {
  return (
    <div className={`space-y-2 ${className}`}>
      <label htmlFor={name} className="block text-sm font-semibold text-slate-900 dark:text-slate-100 transition-colors duration-200">
        {label}
        {required && <span className="text-red-500">*</span>}
      </label>
      <motion.input
        type={type}
        id={name}
        name={name}
        placeholder={placeholder}
        required={required}
        className="w-full px-4 py-3 bg-white dark:bg-slate-700 border-2 border-slate-300 dark:border-slate-600 rounded-xl outline-none text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 transition-colors duration-200"
        whileFocus={{
          borderColor: 'rgb(59, 130, 246)',
          boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.1)',
          scale: 1.01,
          transition: {
            duration: 0.2,
            ease: [0.4, 0.0, 0.2, 1]
          }
        }}
        whileHover={{
          borderColor: 'rgb(96, 165, 250)',
          transition: {
            duration: 0.2
          }
        }}
      />
    </div>
  );
}
