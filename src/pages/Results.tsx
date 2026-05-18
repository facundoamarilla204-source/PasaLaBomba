import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import Button from '../components/Button';
import { Trophy, Home, RotateCcw, Skull } from 'lucide-react';
import { useGame } from '../context/GameContext';

export default function Results() {
  const navigate = useNavigate();
  const { state, resetGameScores } = useGame();

  // Sort players by explosions count (fewest first)
  const sortedPlayers = [...state.players].sort((a, b) => {
    const scoreA = state.scores[a] || 0;
    const scoreB = state.scores[b] || 0;
    return scoreA - scoreB;
  });

  const winner = sortedPlayers[0] || 'Nadie';
  const runnerUps = sortedPlayers.slice(0); // All players in rank order

  const handleRematch = () => {
    resetGameScores();
    navigate('/prep');
  };

  const handleGoHome = () => {
    resetGameScores();
    navigate('/');
  };

  return (
    <div className="w-full max-w-3xl mx-auto space-y-4 md:space-y-6 py-2 md:py-4 px-4 md:px-6 text-center">
      <div className="space-y-1 md:space-y-2">
        <motion.div
           initial={{ scale: 0.8, opacity: 0 }}
           animate={{ scale: 1, opacity: 1 }}
           className="flex justify-center"
        >
          <div className="p-3 md:p-4 bg-yellow-500 rounded-2xl shadow-[0_0_30px_rgba(234,179,8,0.2)]">
            <Trophy className="w-8 h-8 md:w-10 md:h-10 text-black" />
          </div>
        </motion.div>
        
        <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">Fin de Juego</h2>
        <p className="text-neutral-500 uppercase tracking-[0.4em] text-[8px] md:text-[9px] font-black">Marcador Final de Partida</p>
      </div>

      {/* Scrollable Results Pane */}
      <div className="flex-1 w-full max-w-xl mx-auto overflow-y-auto max-h-[48vh] pr-1 scrollbar-none space-y-3 md:space-y-4">
        {/* Winner Spotlight Card (Made much smaller as requested) */}
        <motion.div 
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-neutral-900/60 border border-white/5 p-3 md:p-5 rounded-2xl md:rounded-[24px] space-y-1 shadow-[0_10px_30px_rgba(0,0,0,0.4)]"
        >
          <div className="text-yellow-500 uppercase text-[8px] md:text-[9px] font-black tracking-[0.3em] font-mono flex items-center justify-center gap-1.5">
            ★ MAESTRO DE LA CALMA ★
          </div>
          <div className="text-2xl md:text-4xl font-black uppercase italic tracking-tighter text-white">
            {winner}
          </div>
          <p className="text-neutral-500 text-[9px] md:text-[10px] font-mono uppercase tracking-widest">
            Consiguió esquivar la detonación con maestría táctica
          </p>
        </motion.div>

        {/* Leaderboard Table Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="bg-neutral-950/60 border border-white/5 p-3 md:p-5 rounded-2xl md:rounded-[24px] text-left space-y-2"
        >
          <h3 className="text-[8px] md:text-[9px] font-black uppercase tracking-[0.3em] text-neutral-500 border-b border-white/5 pb-1 md:pb-2">
            Clasificación Táctica
          </h3>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 max-h-[16vh] overflow-y-auto scrollbar-none">
            {runnerUps.map((player, idx) => {
              const isWinner = player === winner;
              const explosions = state.scores[player] || 0;
              return (
                <div key={player} className="flex justify-between items-center py-1 border-b border-white/5 last:border-b-0">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className={`font-mono text-[9px] font-bold ${isWinner ? 'text-yellow-500' : 'text-neutral-600'}`}>
                      #{idx + 1}
                    </span>
                    <span className={`font-black uppercase tracking-wide text-[10px] md:text-xs ${isWinner ? 'text-white' : 'text-neutral-300'} truncate`}>
                      {player}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="font-mono text-[9px] md:text-[10px] font-black text-red-500 bg-red-950/20 border border-red-900/30 px-1.5 py-0.5 rounded-lg flex items-center gap-1">
                      <Skull size={9} /> {explosions}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      <div className="flex flex-row gap-3 max-w-md mx-auto pt-2 md:pt-4">
        <Button size="lg" className="flex-1 gap-2" onClick={handleRematch}>
          <RotateCcw className="w-4 h-4" /> REVANCHA
        </Button>
        <Button variant="secondary" size="lg" className="flex-1 gap-2" onClick={handleGoHome}>
          <Home className="w-4 h-4" /> MENÚ
        </Button>
      </div>
    </div>
  );
}
