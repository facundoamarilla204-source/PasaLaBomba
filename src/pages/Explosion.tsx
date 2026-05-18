import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import Button from '../components/Button';
import { Skull, RotateCcw, Trophy } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { playExplosionSound } from '../utils/audio';

export default function Explosion() {
  const navigate = useNavigate();
  const { state } = useGame();

  useEffect(() => {
    playExplosionSound(state.config.sounds);
  }, [state.config.sounds]);

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center p-6 bg-black overflow-hidden font-sans">
      {/* Dramatic Explosion Visuals */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: [0, 1, 0.4], scale: [0.5, 3, 2.5] }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="absolute inset-0 bg-red-600 blur-[150px] rounded-full mix-blend-screen"
      />
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 0.15 }}
        className="absolute inset-0 bg-white z-[110]"
      />

      {/* Floating Debris / Particles */}
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ x: 0, y: 0, opacity: 1 }}
          animate={{ 
            x: (Math.random() - 0.5) * window.innerWidth * 1.5,
            y: (Math.random() - 0.5) * window.innerHeight * 1.5,
            opacity: 0,
            rotate: Math.random() * 720
          }}
          transition={{ duration: 2, ease: "easeOut", delay: 0.1 }}
          className="absolute w-2 h-2 bg-red-500 z-[115]"
        />
      ))}

      {/* UI Content */}
      <div className="relative z-[120] flex flex-col items-center space-y-6 md:space-y-12 text-center">
        <motion.div
           initial={{ scale: 0.5, rotate: -45, opacity: 0 }}
           animate={{ scale: 1, rotate: 0, opacity: 1 }}
           transition={{ type: "spring", delay: 0.3 }}
           className="bg-white p-6 md:p-10 rounded-[32px] md:rounded-[48px] shadow-[0_0_100px_rgba(255,255,255,0.2)]"
        >
          <Skull className="w-16 h-16 md:w-[100px] md:h-[100px] text-black" />
        </motion.div>

        <div className="space-y-4">
          <motion.h2 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-6xl md:text-[10rem] font-black uppercase tracking-tighter italic text-white"
          >
            ¡BOOM!
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-red-500 font-black uppercase tracking-[0.2em] text-sm md:text-xl max-w-xl mx-auto px-4 md:px-0"
          >
            La bomba detonó en las manos de <span className="text-white underline decoration-red-600 decoration-4 underline-offset-4 block mt-1 md:mt-2 text-xl md:text-3xl font-black italic">{state.lastExplodedPlayer || 'Jugador'}</span>
          </motion.p>
        </div>

        <motion.div
           initial={{ y: 30, opacity: 0 }}
           animate={{ y: 0, opacity: 1 }}
           transition={{ delay: 1.2 }}
           className="flex flex-col md:flex-row gap-3 md:gap-6 w-full max-w-md pt-6 md:pt-10 px-4 md:px-0"
        >
           <Button size="xl" className="w-full md:flex-1 gap-2 md:gap-4" onClick={() => navigate('/prep')}>
             <RotateCcw className="w-5 h-5 md:w-6 md:h-6" /> SIGUIENTE RONDA
           </Button>
           <Button variant="secondary" size="xl" className="w-full md:flex-1 gap-2 md:gap-4" onClick={() => navigate('/results')}>
             <Trophy className="w-5 h-5 md:w-6 md:h-6 text-yellow-500" /> FINALIZAR
           </Button>
        </motion.div>
      </div>

      {/* Screen Shake Effect Mockup */}
      <motion.div
         animate={{ x: [-5, 5, -5, 5, 0], y: [-5, 5, -5, 5, 0] }}
         transition={{ duration: 0.4, repeat: 1 }}
         className="fixed inset-0 pointer-events-none border-[20px] border-red-600/20"
      />
    </div>
  );
}
