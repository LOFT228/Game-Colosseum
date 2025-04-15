import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { HomePage } from './pages/HomePage';
import { Game2048Page } from './pages/Game2048Page';
import { Leaderboard } from './pages/Leaderboard';
import { WalletProvider } from './context/WalletContext';

function App() {
  return (
    <WalletProvider>
      <Router>
        <div className="min-h-screen w-full bg-[#1D1B2E]">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/game/2048" element={<Game2048Page />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
          </Routes>
        </div>
      </Router>
    </WalletProvider>
  );
}

export default App;

   {/* Additional game routes will be added here as they become available */}
          {/* <Route path="/game/snake" element={<SnakePage />} /> */}
          {/* <Route path="/game/tetris" element={<TetrisPage />} /> */}
          {/* <Route path="/game/minesweeper" element={<MinesweeperPage />} /> */}