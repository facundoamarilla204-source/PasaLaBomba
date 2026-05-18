import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import BombIllustration from '../components/BombIllustration';
import Button from '../components/Button';
import { useGame } from '../context/GameContext';
import { CATEGORIES } from '../data/mockData';

import { playTickSound, playPassSound } from '../utils/audio';
import { generateChallenge } from '../utils/challengeGenerator';

const PLAYER_GLOWS = [
  'bg-red-600',
  'bg-cyan-500',
  'bg-purple-600',
  'bg-amber-500',
  'bg-emerald-500',
  'bg-pink-500',
  'bg-blue-600'
];

const PLAYER_TEXTS = [
  'text-red-500',
  'text-cyan-400',
  'text-purple-400',
  'text-amber-400',
  'text-emerald-400',
  'text-pink-400',
  'text-blue-400'
];

const getInitialDuration = (difficulty: string) => {
  switch (difficulty) {
    case 'easy':
      return 25;
    case 'hardcore':
      return 15;
    case 'chaos':
      return 10;
    case 'normal':
    default:
      return 20;
  }
};

export default function GameScreen() {
  const navigate = useNavigate();
  const { state, registerExplosion } = useGame();
  
  const [currentPlayerIndex, setCurrentPlayerIndex] = useState(0);
  const [challengeText, setChallengeText] = useState('');
  const [categoryTitle, setCategoryTitle] = useState('General');
  const [isTicking, setIsTicking] = useState(true);

  // Core Timer States
  const [initialDuration, setInitialDuration] = useState(30);
  const [timeLeft, setTimeLeft] = useState(30);

  const hasExplodedRef = useRef(false);

  // Thread-safe centralized explosion trigger
  const triggerExplosion = (playerName: string) => {
    if (hasExplodedRef.current) return;
    hasExplodedRef.current = true;
    setIsTicking(false);
    registerExplosion(playerName);
    navigate('/explosion');
  };

  // Initialize Word and Categories
  useEffect(() => {
    const challenge = generateChallenge(state.categories, state.config.difficulty);
    setChallengeText(challenge.text);
    setCategoryTitle(challenge.categoryTitle);
    
    const dur = getInitialDuration(state.config.difficulty);
    setInitialDuration(dur);
    setTimeLeft(dur);
  }, [state.config.difficulty, state.categories]);

  // Real Ticking Timer Effect
  useEffect(() => {
    if (timeLeft <= 0 || !isTicking) return;

    // Calculate dynamic interval (shrink interval as timeLeft approaches 0)
    const pct = timeLeft / initialDuration; // 1.0 down to 0.0
    const nextInterval = Math.max(180, 1000 * pct);

    const timer = setTimeout(() => {
      setTimeLeft(prev => {
        const next = prev - 1;
        if (next <= 0) {
          triggerExplosion(state.players[currentPlayerIndex] || `Jugador ${currentPlayerIndex + 1}`);
          return 0;
        }

        // Play tick sound
        const currentPct = next / initialDuration;
        const pitch = 220 + (1 - currentPct) * 600; // 220Hz (deep) up to 820Hz (high/urgent)
        playTickSound(pitch, 0.05, state.config.sounds);

        return next;
      });
    }, nextInterval);

    return () => clearTimeout(timer);
  }, [timeLeft, isTicking, initialDuration, currentPlayerIndex, state.config.sounds]);

  const handlePass = () => {
    // Keep ticking, just pass the hot potato
    if (timeLeft <= 0 || !isTicking) return;

    // Play quick procedural turn-passing feedback sound
    playPassSound(state.config.sounds);

    // Reset timer and generate a fresh dynamic duration for the next player!
    const dur = getInitialDuration(state.config.difficulty);
    setInitialDuration(dur);
    setTimeLeft(dur);

    // Generate fresh challenge for the next turn!
    const challenge = generateChallenge(state.categories, state.config.difficulty);
    setChallengeText(challenge.text);
    setCategoryTitle(challenge.categoryTitle);

    setCurrentPlayerIndex((prev) => (prev + 1) % state.players.length);
  };

  return (
    <div className="w-full max-w-xl mx-auto flex-1 flex flex-col items-center justify-between py-6 px-4 max-h-[85vh] md:max-h-[90vh] space-y-6">
      {/* High-Tech Tactical Timer Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1.5 bg-neutral-900 z-50 overflow-hidden">
        <motion.div 
          initial={{ width: "100%" }}
          animate={{ width: `${(timeLeft / initialDuration) * 100}%` }}
          transition={{ duration: 0.2, ease: "easeOut" }}
          className={`h-full transition-all duration-1000 ${PLAYER_GLOWS[currentPlayerIndex % PLAYER_GLOWS.length]} shadow-[0_0_15px_rgba(255,255,255,0.2)]`}
        />
      </div>

      {/* Active Player Info */}
      <div className="flex flex-col items-center gap-1.5 relative z-10">
        <span className={`${PLAYER_TEXTS[currentPlayerIndex % PLAYER_TEXTS.length]} font-black uppercase tracking-[0.6em] text-[10px] transition-colors duration-1000`}>
          Turno Actual
        </span>
        <motion.h4 
           key={currentPlayerIndex}
           initial={{ y: 10, opacity: 0 }}
           animate={{ y: 0, opacity: 1 }}
           className={`text-3xl md:text-4xl font-black uppercase tracking-tighter transition-colors duration-1000 ${PLAYER_TEXTS[currentPlayerIndex % PLAYER_TEXTS.length]}`}
        >
          {state.players[currentPlayerIndex] || `Jugador ${currentPlayerIndex + 1}`}
        </motion.h4>
      </div>

      {/* Central Bomb */}
      <div className="relative group cursor-pointer flex flex-col items-center justify-center mt-16 md:mt-20" onClick={handlePass}>
        <div className={`absolute inset-x-0 bottom-0 blur-[80px] h-48 rounded-full pointer-events-none transition-all duration-1000 ${PLAYER_GLOWS[currentPlayerIndex % PLAYER_GLOWS.length]} opacity-20`} />
        <BombIllustration isTicking={isTicking} timeLeft={timeLeft} glowColor={PLAYER_GLOWS[currentPlayerIndex % PLAYER_GLOWS.length]} />
      </div>

      {/* Challenge Card (Now in normal vertical flow to prevent clipping) */}
      <div className="w-full relative px-2">
        <AnimatePresence mode="wait">
          <motion.div 
            key={challengeText}
            initial={{ scale: 0.95, opacity: 0, y: 10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 1.02, opacity: 0, y: -10 }}
            className="bg-neutral-950/80 backdrop-blur-3xl border border-white/10 p-6 md:p-8 rounded-3xl text-center shadow-xl min-h-[110px] flex flex-col justify-center animate-breathing"
          >
             <div className="flex items-center justify-center gap-3 mb-2">
                <span className="text-[10px] uppercase font-black tracking-[0.4em] text-neutral-500">Misión Táctica</span>
                <span className={`w-1.5 h-1.5 rounded-full transition-colors duration-1000 ${PLAYER_GLOWS[currentPlayerIndex % PLAYER_GLOWS.length]}`} />
                <span className={`text-[10px] uppercase font-black tracking-[0.4em] transition-colors duration-1000 ${PLAYER_TEXTS[currentPlayerIndex % PLAYER_TEXTS.length]}`}>{categoryTitle}</span>
             </div>
             <div className="text-lg md:text-xl font-black text-white leading-relaxed tracking-wide px-2">
               {challengeText.split('"').map((part, index) => {
                 if (index % 2 !== 0) {
                   return (
                     <span 
                       key={index} 
                       className={`inline-block mx-1 px-2.5 py-0.5 rounded-lg border font-mono text-xl md:text-2xl font-black animate-pulse transition-all duration-1000 ${
                         currentPlayerIndex % PLAYER_TEXTS.length === 0 ? 'bg-red-600/10 border-red-500/30 text-red-500 shadow-[0_0_10px_rgba(239,68,68,0.2)]' :
                         currentPlayerIndex % PLAYER_TEXTS.length === 1 ? 'bg-cyan-600/10 border-cyan-500/30 text-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.2)]' :
                         currentPlayerIndex % PLAYER_TEXTS.length === 2 ? 'bg-purple-600/10 border-purple-500/30 text-purple-400 shadow-[0_0_10px_rgba(168,85,247,0.2)]' :
                         currentPlayerIndex % PLAYER_TEXTS.length === 3 ? 'bg-amber-600/10 border-amber-500/30 text-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.2)]' :
                         currentPlayerIndex % PLAYER_TEXTS.length === 4 ? 'bg-emerald-600/10 border-emerald-500/30 text-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.2)]' :
                         currentPlayerIndex % PLAYER_TEXTS.length === 5 ? 'bg-pink-600/10 border-pink-500/30 text-pink-400 shadow-[0_0_10px_rgba(236,72,153,0.2)]' :
                         'bg-blue-600/10 border-blue-500/30 text-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.2)]'
                       }`}
                     >
                       {part}
                     </span>
                   );
                 }
                 return <span key={index}>{part}</span>;
               })}
             </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Action Area */}
      <div className="w-full max-w-md space-y-4 pt-2">
        <Button size="xl" className="w-full py-6 text-2xl shadow-[0_10px_35px_rgba(255,0,0,0.3)] hover:shadow-[0_15px_45px_rgba(255,0,0,0.4)] transition-all" onClick={handlePass}>
          ¡PALABRA!
        </Button>
        <div className="flex justify-between items-center px-4">
          <div className="text-left">
             <span className="text-[10px] uppercase font-black tracking-widest text-neutral-700">Ronda</span>
             <span className="text-lg font-bold font-mono block">{state.roundsPlayed + 1}</span>
          </div>
          
          <button 
             onClick={() => {
               triggerExplosion(state.players[currentPlayerIndex] || `Jugador ${currentPlayerIndex + 1}`);
             }}
             className="text-neutral-800 hover:text-red-600 transition-colors text-[10px] font-mono tracking-[0.5em] uppercase font-black cursor-pointer"
          >
             Detonación
          </button>

          <div className="text-right">
             <span className="text-[10px] uppercase font-black tracking-widest text-neutral-700">Dificultad</span>
             <span className="text-lg font-bold font-mono text-red-500 block uppercase">{state.config.difficulty}</span>
          </div>
        </div>
      </div>

      {/* Background Ambience */}
      <div className="opacity-30 pt-2">
        <p className="text-[9px] uppercase font-bold tracking-[0.3em] font-mono text-center">
          Mantén el dispositivo alejado de objetos frágiles
        </p>
      </div>
    </div>
  );
}
