import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import * as Icons from 'lucide-react';
import { GAME_MODES } from '../data/mockData';
import Card from '../components/Card';
import Button from '../components/Button';
import { useGame } from '../context/GameContext';

export default function ModeSelection() {
  const navigate = useNavigate();
  const { setMode } = useGame();

  const handleSelectMode = (modeId: string) => {
    setMode(modeId);
    navigate('/config');
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-4 md:space-y-6 px-4 md:px-6 py-2 md:py-4">
      <div className="text-center space-y-1">
        <span className="text-red-600 font-black uppercase tracking-[0.6em] text-[9px]">Challenge Select</span>
        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">Modos de Juego</h2>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 md:gap-4 max-h-[50vh] overflow-y-auto pr-1 scrollbar-none">
        {GAME_MODES.map((mode, index) => {
          const IconComponent = (Icons as any)[mode.icon] || Icons.HelpCircle;
          
          return (
            <motion.div
              key={mode.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => handleSelectMode(mode.id)}
              className="group cursor-pointer"
            >
              <Card 
                className="h-full flex flex-col p-4 md:p-6 border-white/5 bg-neutral-900/50 hover:border-red-600/50 transition-all duration-500 overflow-hidden relative"
              >
                {/* Background Decor */}
                <div className={`absolute -right-8 -top-8 w-16 h-16 blur-[40px] opacity-20 bg-gradient-to-br ${mode.color} transition-all duration-500 group-hover:opacity-30`} />

                <div className={`w-8 h-8 md:w-12 md:h-12 rounded-lg md:rounded-xl bg-neutral-900 flex items-center justify-center mb-3 md:mb-6 border border-white/10 group-hover:border-red-600 transition-colors shadow-2xl shrink-0`}>
                  <IconComponent className="w-4 h-4 md:w-6 md:h-6 text-white" />
                </div>
                
                <h3 className="text-base md:text-xl font-black mb-1 md:mb-2 uppercase tracking-tighter">{mode.title}</h3>
                <p className="text-neutral-500 text-[8px] md:text-xs leading-relaxed mb-4 md:mb-6 font-medium">
                  {mode.description}
                </p>
                
                <div className="mt-auto pt-3 md:pt-4 border-t border-white/5 flex items-center justify-between">
                   <span className="text-[8px] font-black uppercase tracking-[0.2em] text-red-600">Select Mode</span>
                   <Icons.ChevronRight className="w-3.5 h-3.5 text-neutral-700 group-hover:text-red-600 group-hover:translate-x-1 transition-all" />
                </div>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="flex justify-center pt-2 px-4 md:px-0">
        <Button variant="secondary" size="lg" className="px-6" onClick={() => navigate('/')}>VOLVER AL INICIO</Button>
      </div>
    </div>
  );
}
