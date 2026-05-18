import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { useGame } from '../context/GameContext';
import Button from '../components/Button';
import { Users, Plus, Minus } from 'lucide-react';

export default function PlayersCount() {
  const navigate = useNavigate();
  const { state, setConfig } = useGame();
  
  const count = state.config.playersCount;

  const updateCount = (val: number) => {
    const next = Math.max(2, Math.min(15, count + val));
    setConfig({ playersCount: next });
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 md:space-y-16 py-8 md:py-12 px-4 md:px-6 text-center">
      <div className="space-y-2 md:space-y-4">
        <span className="text-red-600 font-black uppercase tracking-[0.6em] text-[10px]">Paso 2 de 4</span>
        <h2 className="text-4xl md:text-8xl font-black uppercase tracking-tighter">¿Cuántos Jugamos?</h2>
      </div>

      <div className="flex items-center justify-center gap-4 md:gap-16">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => updateCount(-1)}
          className="p-4 md:p-8 rounded-full bg-neutral-900 border border-white/10 text-white hover:border-red-600 transition-all shadow-2xl"
        >
          <Minus strokeWidth={3} className="w-8 h-8 md:w-12 md:h-12" />
        </motion.button>
        
        <div className="relative group">
          <motion.div 
            key={count}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-[8rem] md:text-[18rem] font-black italic tracking-tighter text-white leading-none drop-shadow-[0_0_50px_rgba(255,0,0,0.3)]"
          >
            {count}
          </motion.div>
          <div className="absolute -bottom-2 md:-bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 text-red-600 font-black uppercase tracking-[0.4em] text-[8px] md:text-[10px] whitespace-nowrap">
            <Users size={12} /> Jugadores locales
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => updateCount(1)}
          className="p-4 md:p-8 rounded-full bg-red-600 text-white hover:bg-red-700 transition-all shadow-[0_0_30px_rgba(255,0,0,0.4)]"
        >
          <Plus strokeWidth={3} className="w-8 h-8 md:w-12 md:h-12" />
        </motion.button>
      </div>

      <div className="flex flex-col md:flex-row justify-center gap-3 md:gap-6 pt-8 md:pt-16">
        <Button variant="secondary" size="xl" className="w-full md:w-auto" onClick={() => navigate('/categories')}>VOLVER</Button>
        <Button size="xl" className="w-full md:w-auto" onClick={() => navigate('/players-names')}>CONTINUAR</Button>
      </div>
    </div>
  );
}
