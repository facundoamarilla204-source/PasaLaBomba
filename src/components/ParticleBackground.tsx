import { motion } from 'motion/react';

export default function ParticleBackground() {
  const particles = [...Array(30)];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          initial={{ 
            x: Math.random() * 100 + '%', 
            y: Math.random() * 100 + '%',
            opacity: Math.random() * 0.5,
            scale: Math.random() * 1
          }}
          animate={{ 
            y: [null, '-=100%'],
            opacity: [null, 0]
          }}
          transition={{ 
            duration: Math.random() * 10 + 10, 
            repeat: Infinity, 
            ease: "linear",
            delay: Math.random() * 20
          }}
          className="absolute w-1 h-1 bg-red-600 rounded-full blur-[1px]"
        />
      ))}
    </div>
  );
}
