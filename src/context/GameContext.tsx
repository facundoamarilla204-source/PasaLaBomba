import { createContext, useContext, useState, ReactNode } from 'react';

interface GameState {
  mode: string | null;
  categories: string[];
  players: string[];
  scores: Record<string, number>;
  lastExplodedPlayer: string | null;
  roundsPlayed: number;
  config: {
    playersCount: number;
    difficulty: string;
    duration: number;
    sounds: boolean;
  };
}

interface GameContextType {
  state: GameState;
  setMode: (mode: string) => void;
  setCategories: (categories: string[]) => void;
  setPlayers: (players: string[]) => void;
  setConfig: (config: Partial<GameState['config']>) => void;
  registerExplosion: (playerName: string) => void;
  resetGameScores: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GameState>({
    mode: 'classic',
    categories: [],
    players: [],
    scores: {},
    lastExplodedPlayer: null,
    roundsPlayed: 0,
    config: {
      playersCount: 2,
      difficulty: 'normal',
      duration: 35,
      sounds: true,
    },
  });

  const setMode = (mode: string) => setState(s => ({ ...s, mode }));
  const setCategories = (categories: string[]) => setState(s => ({ ...s, categories }));
  const setPlayers = (players: string[]) => setState(s => {
    const scores: Record<string, number> = {};
    players.forEach(p => {
      scores[p] = s.scores[p] || 0;
    });
    return { ...s, players, scores };
  });
  const setConfig = (config: Partial<GameState['config']>) => 
    setState(s => ({ ...s, config: { ...s.config, ...config } }));

  const registerExplosion = (playerName: string) => {
    setState(s => ({
      ...s,
      lastExplodedPlayer: playerName,
      roundsPlayed: s.roundsPlayed + 1,
      scores: {
        ...s.scores,
        [playerName]: (s.scores[playerName] || 0) + 1
      }
    }));
  };

  const resetGameScores = () => {
    setState(s => {
      const resetScores: Record<string, number> = {};
      s.players.forEach(p => {
        resetScores[p] = 0;
      });
      return {
        ...s,
        lastExplodedPlayer: null,
        roundsPlayed: 0,
        scores: resetScores
      };
    });
  };

  return (
    <GameContext.Provider value={{ 
      state, 
      setMode, 
      setCategories, 
      setPlayers, 
      setConfig,
      registerExplosion,
      resetGameScores
    }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) throw new Error('useGame must be used within a GameProvider');
  return context;
}
