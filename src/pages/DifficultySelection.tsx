import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { GAME_MODES } from '../data/mockData';
import { useGame } from '../context/GameContext';
import Card from '../components/Card';
import Button from '../components/Button';
import * as Icons from 'lucide-react';

export default function DifficultySelection() {
  const navigate = useNavigate();
  const { state, setConfig } = useGame();

  const handleSelect = (dif: string) => {
    setConfig({ difficulty: dif });
    navigate('/prep');
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-4 md:space-y-6 px-4 md:px-6 py-2 md:py-4">
      <div className="text-center space-y-1">
        <span className="text-red-600 font-black uppercase tracking-[0.6em] text-[9px]">Paso Final</span>
        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">Nivel Táctico</h2>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4 max-h-[50vh] overflow-y-auto pr-1 scrollbar-none">
        {GAME_MODES.map((mode, index) => {
          const IconComponent = (Icons as any)[mode.icon] || Icons.Zap;
          const isActive = state.config.difficulty === mode.id;
          
          return (
            <motion.div
              key={mode.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => handleSelect(mode.id)}
              className="cursor-pointer group"
            >
              <Card 
                className={`h-full flex flex-col p-4 md:p-6 transition-all duration-500 overflow-hidden relative ${
                  isActive ? 'border-red-600 bg-red-600/5 shadow-[0_0_20px_rgba(255,0,0,0.15)]' : 'border-white/5 bg-neutral-900/50 opacity-60 hover:opacity-100'
                }`}
              >
                {/* Visual Flair */}
                <div className={`absolute -right-8 -top-8 w-16 h-16 blur-[40px] opacity-10 bg-gradient-to-br ${mode.color} transition-all duration-500 group-hover:opacity-20`} />

                <div className={`w-8 h-8 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-neutral-900 flex items-center justify-center mb-3 md:mb-6 border border-white/5 group-hover:border-red-600 transition-colors shadow-2xl shrink-0`}>
                  <IconComponent className={`w-4 h-4 md:w-6 md:h-6 ${isActive ? 'text-red-500' : 'text-neutral-500'}`} />
                </div>
                
                <h3 className="text-base md:text-xl font-black mb-1 md:mb-2 uppercase tracking-tighter">{mode.title}</h3>
                <p className="text-neutral-500 text-[8px] md:text-[10px] leading-relaxed font-bold uppercase tracking-widest">
                  {mode.description}
                </p>

                {isActive && (
                  <motion.div 
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="absolute bottom-3 right-3 w-2 h-2 bg-red-600 rounded-full shadow-[0_0_6px_rgba(255,0,0,0.8)]"
                  />
                )}
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="flex justify-center pt-2 px-4 md:px-0">
        <Button variant="secondary" size="lg" className="px-6" onClick={() => navigate('/players-names')}>VOLVER</Button>
      </div>
    </div>
  );
}
