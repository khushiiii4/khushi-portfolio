'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export default function Button({ 
  children, 
  variant = 'primary', 
  className,
  onClick,
  type = 'button',
  disabled = false,
}: ButtonProps) {
  const styles = {
    primary: {
      background: 'linear-gradient(to right, #6D28D9, #8B5CF6)',
      color: '#ffffff',
      boxShadow: '0 10px 25px rgba(109, 40, 217, 0.3)',
    },
    secondary: {
      background: 'linear-gradient(to right, #8B5CF6, #A78BFA)',
      color: '#ffffff',
      boxShadow: '0 10px 25px rgba(139, 92, 246, 0.3)',
    },
    outline: {
      border: '2px solid #8B5CF6',
      color: '#8B5CF6',
      background: 'transparent',
    },
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05, y: -2, boxShadow: '0 10px 30px rgba(109, 40, 217, 0.5)' }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      className={cn(
        'px-6 py-3 rounded-lg font-semibold transition-all duration-300',
        className
      )}
      style={styles[variant]}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {children}
    </motion.button>
  );
}
