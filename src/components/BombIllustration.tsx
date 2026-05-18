import { motion } from 'motion/react';

interface BombIllustrationProps {
  className?: string;
  isTicking?: boolean;
  timeLeft?: number;
  glowColor?: string;
}

export default function BombIllustration({ 
  className = '', 
  isTicking = false,
  timeLeft,
  glowColor = 'bg-red-600'
}: BombIllustrationProps) {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className={`relative w-56 h-56 md:w-72 md:h-72 ${className}`}>
      {/* Outer Atmospheric Glow */}
      <motion.div 
        animate={{ 
          scale: isTicking ? [1, 1.3, 1] : [1, 1.1, 1],
          opacity: isTicking ? [0.4, 0.8, 0.4] : [0.2, 0.4, 0.2]
        }}
        transition={{ 
          duration: isTicking ? 0.8 : 4, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className={`absolute inset-0 blur-[100px] rounded-full transition-all duration-1000 ${glowColor}`}
      />

      {/* Main Bomb Spherical Body */}
      <div className="relative w-full h-full bg-neutral-950 rounded-full border-[10px] border-neutral-900 flex items-center justify-center overflow-hidden shadow-[0_0_80px_rgba(0,0,0,1)]">
        {/* Metallic Texture and Shading */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.05)_0%,transparent_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,transparent_0%,rgba(255,0,0,0.05)_100%)]" />
        
        {/* Central Information Core */}
        <div className="z-10 flex flex-col items-center">
           <motion.div 
            animate={isTicking ? { 
              scale: [1, 1.05, 1],
              textShadow: ["0 0 10px rgba(255,0,0,0.5)", "0 0 30px rgba(255,0,0,0.8)", "0 0 10px rgba(255,0,0,0.5)"]
            } : {
              textShadow: ["0 0 8px rgba(255,0,0,0.4)", "0 0 20px rgba(255,0,0,0.8)", "0 0 8px rgba(255,0,0,0.4)"]
            }}
            transition={{ 
              duration: isTicking ? 0.5 : 3, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="text-red-100 font-mono text-3xl md:text-5xl font-black tracking-wider drop-shadow-[0_0_15px_rgba(255,0,0,0.5)]"
          >
            {timeLeft !== undefined ? formatTime(timeLeft) : 'ACTIVO'}
          </motion.div>
          <div className={`mt-1 md:mt-2 text-[8px] md:text-[10px] uppercase font-black tracking-[0.3em] pl-[0.3em] transition-colors duration-1000 ${
            glowColor === 'bg-cyan-500' ? 'text-cyan-500/50' : 
            glowColor === 'bg-purple-600' ? 'text-purple-500/50' : 
            glowColor === 'bg-amber-500' ? 'text-amber-500/50' : 
            glowColor === 'bg-emerald-500' ? 'text-emerald-500/50' : 
            glowColor === 'bg-pink-500' ? 'text-pink-500/50' : 
            glowColor === 'bg-blue-600' ? 'text-blue-500/50' : 
            'text-red-600/50'
          }`}>
            {timeLeft !== undefined ? 'Restante' : 'Tactical Unit'}
          </div>
        </div>

        {/* Scan Lines Overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,white_2px,white_4px)]" />
      </div>

      {/* Top Fuse/Hardware Connector */}
      <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-12 h-20 bg-neutral-900 rounded-t-2xl border-t-2 border-x-2 border-white/5 flex flex-col items-center">
        <div className="w-1 h-32 bg-neutral-800 absolute -top-24 rounded-full" />
        <motion.div 
           animate={{ 
             scale: [1, 1.5, 1],
             opacity: [0.8, 1, 0.8]
           }}
           transition={{ duration: 0.1, repeat: Infinity }}
           className="w-4 h-4 bg-orange-600 blur-sm rounded-full absolute -top-28"
        />
      </div>

    </div>
  );
}
