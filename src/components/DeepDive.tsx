import React from 'react';
import { LucideIcon } from 'lucide-react';

interface DeepDiveProps {
  title?: string;
  description?: string;
  icon?: LucideIcon;
  children?: React.ReactNode;
  className?: string;
  variant?: 'default' | 'editorial' | 'minimal';
}

export default function DeepDive({
  title = 'Deep Dive',
  description,
  icon: Icon,
  children,
  className = '',
  variant = 'default',
}: DeepDiveProps) {
  const variantStyles = {
    default: 'bg-white border border-[#E8E3DB]',
    editorial: 'bg-[#FAF8F5] border-2 border-[#D4A574]',
    minimal: 'bg-transparent border-none',
  };

  return (
    <div
      className={`rounded-2xl p-8 shadow-[0_4px_24px_rgba(0,0,0,0.06)] ${variantStyles[variant]} ${className}`}
    >
      {(Icon || title) && (
        <div className="flex items-center gap-4 mb-6">
          {Icon && (
            <div className="w-12 h-12 rounded-xl bg-[#D4A574]/10 flex items-center justify-center">
              <Icon className="w-6 h-6 text-[#D4A574]" />
            </div>
          )}
          <div>
            {title && (
              <h3
                className="text-2xl font-semibold text-[#2B2B2B]"
                style={{ fontFamily: 'Fraunces, serif' }}
              >
                {title}
              </h3>
            )}
          </div>
        </div>
      )}

      {description && (
        <p
          className="text-[#2B2B2B]/70 mb-6"
          style={{ fontFamily: 'Manrope, sans-serif' }}
        >
          {description}
        </p>
      )}

      <div className="text-[#2B2B2B]" style={{ fontFamily: 'Manrope, sans-serif' }}>
        {children}
      </div>
    </div>
  );
}
