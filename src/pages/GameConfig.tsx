import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import Card from '../components/Card';
import Button from '../components/Button';
import { Users, Timer, Target, Volume2, ArrowLeft } from 'lucide-react';
import { useGame } from '../context/GameContext';

export default function GameConfig() {
  const navigate = useNavigate();
  const { state, setConfig } = useGame();

  return (
    <div className="w-full max-w-4xl mx-auto space-y-4 md:space-y-6 py-2 md:py-4 px-4 md:px-6">
      <div className="space-y-1 text-center">
        <div className="flex items-center justify-center gap-2 mb-1">
           <span className="h-[1px] w-4 bg-red-600/30" />
           <span className="text-red-600 font-black uppercase tracking-[0.4em] text-[8px]">Local Setup</span>
           <span className="h-[1px] w-4 bg-red-600/30" />
        </div>
        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">Armar Partida</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 max-h-[55vh] overflow-y-auto pr-1 scrollbar-none">
        {/* Left Side: Sliders */}
        <div className="space-y-4 md:space-y-6 bg-neutral-900/30 p-4 rounded-[20px] border border-white/5">
          <div className="space-y-2">
             <div className="flex justify-between items-end">
                <div className="flex items-center gap-1.5 text-neutral-500 uppercase text-[9px] font-black tracking-widest">
                  <Users className="w-3 h-3" /> Jugadores
                </div>
                <span className="text-lg font-black font-mono">{state.config.playersCount}</span>
             </div>
             <input 
                type="range" 
                min="2" max="15" step="1"
                value={state.config.playersCount}
                onChange={(e) => setConfig({ playersCount: parseInt(e.target.value) })}
                className="w-full h-1.5 bg-neutral-900 rounded-lg appearance-none cursor-pointer accent-red-600 border border-white/5"
             />
          </div>

          <div className="space-y-2">
             <div className="flex justify-between items-end">
                <div className="flex items-center gap-1.5 text-neutral-500 uppercase text-[9px] font-black tracking-widest">
                  <Timer className="w-3 h-3" /> Tiempo (Mecha)
                </div>
                <span className="text-lg font-black font-mono">{state.config.duration}s</span>
             </div>
             <input 
                type="range" 
                min="10" max="120" step="5"
                value={state.config.duration}
                onChange={(e) => setConfig({ duration: parseInt(e.target.value) })}
                className="w-full h-1.5 bg-neutral-900 rounded-lg appearance-none cursor-pointer accent-red-600 border border-white/5"
             />
          </div>
        </div>

        {/* Right Side: Options */}
        <div className="space-y-4 md:space-y-6 bg-neutral-900/30 p-4 rounded-[20px] border border-white/5">
          <div className="space-y-2">
             <div className="flex items-center gap-1.5 text-neutral-500 uppercase text-[9px] font-black tracking-widest">
                <Target className="w-3 h-3" /> Dificultad
             </div>
             <div className="flex gap-1 p-0.5 bg-neutral-900 border border-white/5 rounded-xl">
               {['easy', 'media', 'hardcore'].map((level) => (
                 <button 
                   key={level}
                   onClick={() => setConfig({ difficulty: level })}
                   className={`flex-1 py-1.5 md:py-2 text-[8px] md:text-[9px] font-black uppercase tracking-widest rounded-lg transition-all ${
                     state.config.difficulty === level 
                       ? 'bg-red-600 text-white shadow-xl' 
                       : 'text-neutral-600 hover:text-white'
                   }`}
                 >
                   {level}
                 </button>
               ))}
             </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-neutral-900/50 border border-white/5 rounded-xl">
             <div className="flex items-center gap-2">
                <div className="p-1.5 bg-white/5 rounded-lg">
                   <Volume2 className={`w-3.5 h-3.5 ${state.config.sounds ? 'text-red-500' : 'text-neutral-700'}`} />
                </div>
                <div>
                   <div className="text-[9px] font-black uppercase tracking-widest">Sonidos FX</div>
                   <div className="text-[7px] text-neutral-600 uppercase">Implosión & Ticking</div>
                </div>
             </div>
             <button 
                onClick={() => setConfig({ sounds: !state.config.sounds })}
                className={`w-9 h-5 rounded-full border border-white/10 transition-colors p-0.5 flex items-center ${state.config.sounds ? 'justify-end bg-red-600' : 'justify-start bg-neutral-800'}`}
             >
                <div className="w-3.5 h-3.5 bg-white rounded-full shadow-sm" />
             </button>
          </div>
        </div>
      </div>

      <div className="flex flex-row gap-3 pt-2 md:pt-4">
         <Button variant="secondary" size="lg" className="w-1/3" onClick={() => navigate('/modes')}>
            <ArrowLeft className="w-3.5 h-3.5 mr-1" /> VOLVER
         </Button>
         <Button size="lg" className="flex-1" onClick={() => navigate('/players-names', { state: { fromConfig: true } })}>
            CONFIRMAR NOMBRES
         </Button>
      </div>

      <p className="text-center text-[8px] text-neutral-700 uppercase tracking-[0.4em] font-mono">
        Configuración almacenada localmente para esta partida
      </p>
    </div>
  );
}
