import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { CATEGORIES } from '../data/mockData';
import Card from '../components/Card';
import Button from '../components/Button';
import { useGame } from '../context/GameContext';
import * as Icons from 'lucide-react';

export default function CategoriesSelection() {
  const navigate = useNavigate();
  const { state, setCategories } = useGame();
  const [selected, setSelected] = useState<string[]>(state.categories);

  const toggleCategory = (id: string) => {
    setSelected(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleContinue = () => {
    setCategories(selected);
    navigate('/players-count');
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-4 md:space-y-6 px-4 md:px-6 py-2 md:py-4">
      <div className="text-center space-y-1">
        <span className="text-red-600 font-black uppercase tracking-[0.6em] text-[9px]">Setup Partida</span>
        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">Categorías</h2>
        <p className="text-neutral-500 font-mono text-[9px] uppercase tracking-widest">Selecciona las que quieras jugar ({selected.length} seleccionadas)</p>
      </div>

      <div className="grid grid-cols-3 md:grid-cols-4 gap-2 md:gap-4 max-h-[50vh] overflow-y-auto pr-1 scrollbar-none p-3 md:p-4">
        {CATEGORIES.map((cat, index) => {
          const IconComponent = (Icons as any)[cat.icon] || Icons.HelpCircle;
          const isActive = selected.includes(cat.id);
          
          return (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.03 }}
              onClick={() => toggleCategory(cat.id)}
              className="cursor-pointer"
            >
              <Card 
                className={`h-full flex flex-col items-center justify-center p-3 md:p-6 transition-all duration-300 ${
                  isActive ? 'border-red-600 bg-red-600/10 shadow-[0_0_20px_rgba(255,0,0,0.15)] scale-[1.03]' : 'border-white/5 bg-neutral-900/50 grayscale opacity-60'
                }`}
              >
                <div className={`mb-1.5 md:mb-3 transition-colors ${isActive ? 'text-white' : 'text-neutral-600'}`}>
                  <IconComponent className="w-5 h-5 md:w-7 md:h-7" />
                </div>
                <h3 className="text-[8px] md:text-xs font-black uppercase tracking-widest text-center">{cat.title}</h3>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="flex flex-row justify-center gap-3 pt-2 md:pt-4">
        <Button variant="secondary" size="lg" className="px-6" onClick={() => navigate('/')}>VOLVER</Button>
        <Button size="lg" className="px-8" onClick={handleContinue} disabled={selected.length === 0}>CONTINUAR</Button>
      </div>
    </div>
  );
}
