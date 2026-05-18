import { ReactNode } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLocation } from 'react-router-dom';
import ParticleBackground from '../components/ParticleBackground';

interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const location = useLocation();

  return (
    <div className="h-screen w-screen relative overflow-hidden flex flex-col items-center bg-black">
      <ParticleBackground />
      
      {/* Immersive Background Elements */}
      <div className="atmosphere" />
      <div className="glow-spot" />

      {/* Content Container */}
      <main className="relative z-10 w-full max-w-[1200px] mx-auto flex-1 flex flex-col items-center justify-center p-4 md:p-6 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="w-full flex-1 flex flex-col items-center justify-center overflow-hidden"
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Subtle UI Accents */}
      <div className="fixed top-8 left-8 z-50 pointer-events-none hidden md:block">
        <div className="text-red-600/30 font-mono text-[10px] tracking-[0.5em] uppercase">
          Ignis: Tactical Device // Local
        </div>
      </div>

      {/* Global Footer */}
      <footer className="absolute bottom-4 z-50 w-full text-center pointer-events-none">
        <div className="text-white/20 font-mono text-[8px] md:text-[9px] tracking-[0.4em] uppercase transition-colors pointer-events-auto cursor-default select-none">
          Diseñado por <span className="text-red-600/40 font-bold hover:text-red-600/70 transition-colors">Facundo Amarilla</span>
        </div>
      </footer>
    </div>
  );
}
