import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import Button from '../components/Button';
import Card from '../components/Card';
import { HelpCircle, Info, Zap, AlertTriangle, ArrowLeft } from 'lucide-react';

export default function HowToPlay() {
  const navigate = useNavigate();

  const steps = [
    {
      icon: <Zap className="text-yellow-500" />,
      title: "El Desafío",
      desc: "Aparecerá una categoría y una combinación de letras. Piensa rápido en una palabra que encaje."
    },
    {
      icon: <AlertTriangle className="text-red-500" />,
      title: "Pasa la Bomba",
      desc: "En cuanto digas la palabra, presiona el botón y pasa el teléfono al siguiente jugador."
    },
    {
      icon: <Info className="text-blue-500" />,
      title: "No Explotes",
      desc: "El tiempo es aleatorio e impredecible. ¡Si la bomba explota en tus manos, pierdes la ronda!"
    }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto space-y-4 md:space-y-6 py-2 md:py-4 px-4 md:px-6">
      <div className="text-center space-y-1">
        <div className="flex justify-center mb-1">
          <HelpCircle className="w-6 h-6 text-red-600" />
        </div>
        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">Cómo Jugar</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 md:gap-4 max-h-[50vh] overflow-y-auto pr-1 scrollbar-none">
        {steps.map((step, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="h-full space-y-3 p-4 md:p-6 bg-neutral-900/50">
              <div className="w-8 h-8 bg-black rounded-xl flex items-center justify-center border border-white/10 shrink-0">
                {step.icon}
              </div>
              <h3 className="text-base md:text-lg font-black uppercase tracking-tight">{step.title}</h3>
              <p className="text-neutral-500 text-[9px] md:text-xs leading-relaxed font-bold uppercase tracking-wide">
                {step.desc}
              </p>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="flex justify-center pt-2">
        <Button size="lg" variant="secondary" className="px-6" onClick={() => navigate('/')}>
          <ArrowLeft className="mr-2 w-4 h-4" /> ENTENDIDO, VOLVER
        </Button>
      </div>
    </div>
  );
}
