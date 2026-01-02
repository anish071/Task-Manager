import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  depth?: boolean;
}

const Card: React.FC<CardProps> = ({ 
  children, 
  className, 
  hover = false,
  depth = false
}) => {
  const baseClasses = 'bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 transition-all duration-200';
  
  const hoverClasses = hover ? 'hover:shadow-2xl hover:-translate-y-1' : '';
  const depthClasses = depth ? 'shadow-xl' : 'shadow-lg';

  return (
    <motion.div
      whileHover={hover ? { 
        scale: 1.02,
        rotateX: 2,
        rotateY: 2,
        transformPerspective: 1000
      } : {}}
      className={clsx(
        baseClasses,
        depthClasses,
        hoverClasses,
        className
      )}
    >
      {children}
    </motion.div>
  );
};

export default Card;