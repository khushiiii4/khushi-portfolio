'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className, hover = true }: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={hover ? { 
        y: -5, 
        scale: 1.02,
        boxShadow: '0 0 30px rgba(56, 189, 248, 0.4)',
      } : {}}
      transition={{ duration: 0.3 }}
      className={cn(
        'glass rounded-xl p-6 border border-white/10 backdrop-blur-lg bg-white/5',
        'hover:border-primary-400/50 transition-all duration-300',
        className
      )}
    >
      {children}
    </motion.div>
  );
}
