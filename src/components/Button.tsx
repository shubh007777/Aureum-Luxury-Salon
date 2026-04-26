import React, { type ReactNode, type ComponentPropsWithoutRef } from 'react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
}

export default function Button({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  type = 'button',
  onClick,
  ...props
}: ButtonProps) {
  const variants = {
    primary: 'bg-gold hover:bg-gold-light text-luxury-black font-semibold shadow-lg shadow-gold/20 overflow-hidden relative group',
    outline: 'border border-gold text-gold hover:bg-gold hover:text-luxury-black font-semibold',
    ghost: 'text-white hover:text-gold transition-colors',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg uppercase tracking-widest',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        'inline-flex items-center justify-center rounded-sm transition-all duration-300',
        variants[variant],
        sizes[size],
        className
      )}
      type={type}
      onClick={onClick}
      {...props}
    >
      {variant === 'primary' && (
        <span className="absolute inset-0 w-[200%] h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]" />
      )}
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
}
