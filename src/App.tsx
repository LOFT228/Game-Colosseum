import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { HomePage } from './pages/HomePage';
import { GamesPage } from './pages/GamesPage';
import { Game2048Page } from './pages/Game2048Page';
import { Leaderboard } from './pages/Leaderboard';
import { PrivacyPolicy } from './pages/PrivacyPolicy';
import { TermsConditions } from './pages/TermsConditions';
import { WalletProvider, useWallet } from './context/WalletContext';
import { SignMessageModal } from './components/SignMessageModal';
import { PixelDots } from './components/PixelDots';
import { Loader } from './components/Loader';

function AppContent() {
  const [isLoading, setIsLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const { showSignModal, setShowSignModal, signMessage, isSigning, walletAddress } = useWallet();

  useEffect(() => {
    // Simulate app initialization with progress
    const progressInterval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => {
            setIsLoading(false);
          }, 300);
          return 100;
        }
        // Increment progress with some randomness
        const increment = Math.random() * 15 + 5;
        return Math.min(100, prev + increment);
      });
    }, 100);

    return () => clearInterval(progressInterval);
  }, []);

  const authMessage = walletAddress
    ? `Welcome to GameColosseum!\n\nSign this message to authenticate.\n\nWallet: ${walletAddress}\nTimestamp: ${Date.now()}`
    : '';

  return (
    <>
      <Router>
        <div className="min-h-screen w-full bg-[#020102] text-white flex flex-col relative">
          <PixelDots density={0.4} dotSize={2} color="rgba(255, 255, 255, 0.2)" opacity={0.3} />
          <div 
            className={`relative z-10 transition-all duration-500 ${
              isLoading ? 'blur-md pointer-events-none' : 'blur-0'
            }`}
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/games" element={<GamesPage />} />
              <Route path="/game/2048" element={<Game2048Page />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="/privacy" element={<PrivacyPolicy />} />
              <Route path="/terms" element={<TermsConditions />} />
            </Routes>
          </div>
        </div>
      </Router>
      
      {isLoading && (
        <Loader 
          fullScreen 
          text="Loading GameColosseum..." 
          progress={loadingProgress}
        />
      )}
      
      {!isLoading && (
        <SignMessageModal
          isOpen={showSignModal}
          onClose={() => setShowSignModal(false)}
          onSign={signMessage}
          message={authMessage}
          isSigning={isSigning}
        />
      )}
    </>
  );
}

function App() {
  return (
    <WalletProvider>
      <AppContent />
    </WalletProvider>
  );
}

export default App;