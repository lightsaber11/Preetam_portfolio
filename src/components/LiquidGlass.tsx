import type { HTMLAttributes } from 'react';

interface LiquidGlassProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'panel' | 'heading' | 'button';
}

const variantClass: Record<NonNullable<LiquidGlassProps['variant']>, string> = {
  panel: '',
  heading: 'liquid-glass--card',
  button: 'liquid-glass--button',
};

export function LiquidGlass({ variant = 'panel', className = '', children, ...rest }: LiquidGlassProps) {
  return (
    <div className={`liquid-glass ${variantClass[variant]} ${className}`.trim()} {...rest}>
      {children}
    </div>
  );
}
