import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import BombIllustration from '../components/BombIllustration';

export default function Preparation() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/game');
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-center space-y-8 md:space-y-12 text-center px-4 md:px-0">
      <motion.div
        animate={{ 
          scale: [1, 1.05, 1],
          opacity: [1, 0.8, 1]
        }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <BombIllustration isTicking={false} className="!w-44 !h-44 md:!w-56 md:!h-56" />
      </motion.div>

      <div className="space-y-4 md:space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-red-500 font-black uppercase tracking-[0.6em] text-[10px] md:text-sm"
        >
          Preparando Dispositivo
        </motion.div>
        
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
          className="text-4xl md:text-7xl font-black uppercase tracking-tighter"
        >
          ¡PASEN EL TELÉFONO!
        </motion.h2>

        <p className="text-neutral-500 uppercase tracking-widest text-[9px] md:text-xs font-bold">
          La partida comenzará en unos segundos...
        </p>
      </div>

      {/* Loading Bar */}
      <div className="w-64 h-1 bg-neutral-900 rounded-full overflow-hidden border border-white/5">
        <motion.div 
           initial={{ width: 0 }}
           animate={{ width: "100%" }}
           transition={{ duration: 3, ease: "linear" }}
           className="h-full bg-red-600 shadow-[0_0_15px_rgba(255,0,0,0.5)]"
        />
      </div>
    </div>
  );
}
