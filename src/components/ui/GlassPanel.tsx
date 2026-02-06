import type { ReactNode } from 'react';

interface GlassPanelProps {
  children: ReactNode;
  variant?: 'default' | 'active' | 'elevated';
  className?: string;
  onClick?: () => void;
  hoverable?: boolean;
}

export function GlassPanel({
  children,
  variant = 'default',
  className = '',
  onClick,
  hoverable = false,
}: GlassPanelProps) {
  const baseStyles = {
    default: 'glass',
    active: 'glass-active',
    elevated: 'glass-elevated',
  };

  const hoverStyles = hoverable
    ? 'transition-all duration-200 hover:bg-white/5 hover:border-border-default cursor-pointer'
    : '';

  return (
    <div
      className={`${baseStyles[variant]} ${hoverStyles} ${className}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {children}
    </div>
  );
}
