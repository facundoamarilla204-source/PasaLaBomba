import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { useGame } from '../context/GameContext';
import Button from '../components/Button';
import Card from '../components/Card';
import { User, ArrowRight } from 'lucide-react';

export default function PlayersNames() {
  const navigate = useNavigate();
  const location = useLocation();
  const { state, setPlayers } = useGame();
  const [names, setNames] = useState<string[]>([]);
  
  const fromConfig = location.state?.fromConfig;

  useEffect(() => {
    // Initialize names based on count
    const initialNames = Array.from({ length: state.config.playersCount }, (_, i) => state.players[i] || `Jugador ${i + 1}`);
    setNames(initialNames);
  }, [state.config.playersCount]);

  const handleNameChange = (index: number, value: string) => {
    const newNames = [...names];
    newNames[index] = value;
    setNames(newNames);
  };

  const handleContinue = () => {
    setPlayers(names);
    if (fromConfig) {
      navigate('/prep');
    } else {
      navigate('/difficulty');
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-4 md:space-y-6 py-2 md:py-4 px-4 md:px-6">
      <div className="text-center space-y-1">
        <span className="text-red-600 font-black uppercase tracking-[0.6em] text-[9px]">Paso 3 de 4</span>
        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">Sus Nombres</h2>
        <p className="text-neutral-500 font-mono text-[9px] uppercase tracking-widest">Identifica a los participantes</p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 md:gap-3 max-h-[50vh] overflow-y-auto pr-1 scrollbar-none w-full">
        {names.map((name, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.03 }}
            className="w-[calc(50%-6px)] sm:w-[calc(33.33%-8px)] lg:w-[calc(25%-12px)] min-w-[140px] max-w-[280px]"
          >
            <Card className="flex items-center gap-2 p-2.5 group focus-within:border-red-600 transition-colors bg-neutral-900/50">
              <div className="w-8 h-8 bg-neutral-900 border border-white/5 rounded-lg flex items-center justify-center text-red-600 group-focus-within:bg-red-600 group-focus-within:text-white transition-all shrink-0">
                <User className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0 space-y-0.5">
                <label className="block text-[8px] font-black uppercase tracking-widest text-neutral-600 truncate">Jugador {index + 1}</label>
                <input 
                  type="text"
                  value={name}
                  onChange={(e) => handleNameChange(index, e.target.value)}
                  placeholder="Nombre..."
                  className="w-full bg-transparent border-none text-sm font-bold p-0 focus:ring-0 placeholder:text-neutral-800 focus:outline-none"
                />
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="flex flex-row justify-center gap-3 pt-2 md:pt-4">
        <Button variant="secondary" size="lg" className="px-6" onClick={() => navigate('/players-count')}>VOLVER</Button>
        <Button size="lg" className="px-8 group" onClick={handleContinue}>
          CONTINUAR <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
        </Button>
      </div>
    </div>
  );
}
