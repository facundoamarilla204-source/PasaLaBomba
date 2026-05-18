import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { GameProvider } from './context/GameContext';
import MainLayout from './layouts/MainLayout';

// Pages
import Home from './pages/Home';
import CategoriesSelection from './pages/CategoriesSelection';
import PlayersCount from './pages/PlayersCount';
import PlayersNames from './pages/PlayersNames';
import DifficultySelection from './pages/DifficultySelection';
import Preparation from './pages/Preparation';
import GameScreen from './pages/GameScreen';
import Explosion from './pages/Explosion';
import Results from './pages/Results';
import HowToPlay from './pages/HowToPlay';
import ModeSelection from './pages/ModeSelection';
import GameConfig from './pages/GameConfig';

export default function App() {
  return (
    <GameProvider>
      <BrowserRouter>
        <MainLayout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/categories" element={<CategoriesSelection />} />
            <Route path="/players-count" element={<PlayersCount />} />
            <Route path="/players-names" element={<PlayersNames />} />
            <Route path="/difficulty" element={<DifficultySelection />} />
            <Route path="/prep" element={<Preparation />} />
            <Route path="/game" element={<GameScreen />} />
            <Route path="/explosion" element={<Explosion />} />
            <Route path="/results" element={<Results />} />
            <Route path="/how-to-play" element={<HowToPlay />} />
            <Route path="/modes" element={<ModeSelection />} />
            <Route path="/config" element={<GameConfig />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </MainLayout>
      </BrowserRouter>
    </GameProvider>
  );
}
