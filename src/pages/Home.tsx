import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import BombIllustration from '../components/BombIllustration';
import Button from '../components/Button';
import { useGame } from '../context/GameContext';

export default function Home() {
  const navigate = useNavigate();
  const { resetGameScores } = useGame();

  return (
    <div className="w-full flex-1 flex flex-col items-center justify-center text-center space-y-12 md:space-y-16 py-6 md:py-8">
      <motion.div
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="space-y-2 md:space-y-4 relative z-10 px-4"
      >
        <h1 className="text-4xl sm:text-5xl md:text-[9rem] lg:text-[10rem] font-black italic tracking-tighter text-white uppercase leading-[0.85] md:leading-[0.8] drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
          ¡Pasa la Bomba!
        </h1>
      </motion.div>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, duration: 1.2 }}
        className="relative mt-4 md:mt-0"
      >
        <BombIllustration isTicking={false} className="!w-44 !h-44 md:!w-56 md:!h-56" />

        {/* Subtle Smoke Effect */}
        <motion.div
          animate={{ opacity: [0.1, 0.3, 0.1], x: [-20, 20, -20] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[300px] md:w-[400px] h-32 bg-white/5 blur-[60px] rounded-full"
        />
      </motion.div>

      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex flex-col gap-3 md:gap-6 w-full max-w-lg px-4 md:px-0"
      >
        <div className="flex flex-col md:flex-row gap-3 md:gap-4 w-full">
          <Button size="xl" variant="primary" className="flex-1" onClick={() => { resetGameScores(); navigate('/categories'); }}>
            JUGAR
          </Button>
          <Button size="xl" variant="secondary" className="flex-1" onClick={() => navigate('/modes')}>
            MODOS
          </Button>
        </div>
        <Button size="lg" variant="outline" className="w-full border-white/5 hover:border-white/20 text-neutral-500" onClick={() => navigate('/how-to-play')}>
          CÓMO JUGAR
        </Button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="text-neutral-600 text-[9px] md:text-[10px] uppercase font-bold tracking-[0.2em] pt-4 md:pt-10"
      >

      </motion.div>
    </div>
  );
}
