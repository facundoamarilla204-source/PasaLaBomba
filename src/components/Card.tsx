import { ReactNode } from 'react';
import { motion } from 'motion/react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

export default function Card({ children, className = '', hoverEffect = false }: CardProps) {
  return (
    <motion.div
      whileHover={hoverEffect ? { 
        y: -4,
        borderColor: "rgba(255, 0, 0, 0.4)",
        backgroundColor: "rgba(25, 25, 25, 0.9)",
        boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5), 0 0 20px rgba(255, 0, 0, 0.1)"
      } : {}}
      className={`glass-card p-6 border border-white/10 transition-all duration-300 backdrop-blur-xl ${className}`}
    >
      {children}
    </motion.div>
  );
}
