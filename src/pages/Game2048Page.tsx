import { useEffect, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, RotateCcw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Board } from '../components/Board';
import { useGame } from '../hooks/useGame';
import { useWallet } from '../context/WalletContext';
import { Header } from '../components/Header';
import { useConnection, useWallet as useAdapterWallet } from '@solana/wallet-adapter-react';
import { payForGame } from '../utils/solanaPayment';
import { Loader } from '../components/Loader';

export function Game2048Page() {
  const {
    board,
    score,
    bestScore,
    isGameOver,
    move,
    resetGame,
    submitScore
  } = useGame();

  const { isWalletConnected, walletAddress, connectWallet } = useWallet();
  const { connection } = useConnection();
  const wallet = useAdapterWallet();
  const navigate = useNavigate();

  const [isGameStarted, setIsGameStarted] = useState(false);
  const [isTransactionInProgress, setIsTransactionInProgress] = useState(false);
  const [hasAttemptedConnection, setHasAttemptedConnection] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const savedGameState = localStorage.getItem('2048-game-state');
    
    if (savedGameState === 'started') {
      setIsGameStarted(true);
    }
    
    // Спробуємо підключити гаманець автоматично при завантаженні сторінки
    if (!isWalletConnected && !hasAttemptedConnection) {
      setHasAttemptedConnection(true);
      connectWallet().catch(() => {
        // Якщо не вдалося підключити гаманець, перенаправляємо на головну
        navigate('/');
      });
    }
  }, [isWalletConnected, navigate, hasAttemptedConnection, connectWallet]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isGameStarted) {
        return;
      }

      if (!isWalletConnected) return;
      
      switch (e.key) {
        case 'ArrowUp':
          move('up');
          break;
        case 'ArrowDown':
          move('down');
          break;
        case 'ArrowLeft':
          move('left');
          break;
        case 'ArrowRight':
          move('right');
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [move, isGameStarted, isWalletConnected]);

  useEffect(() => {
    // Якщо гра закінчилася і гаманець підключений, відправляємо результат
    if (isGameOver && isWalletConnected && walletAddress) {
      console.log(`Game over! Submitting best score: ${bestScore} for wallet: ${walletAddress}`);
      submitScore(walletAddress, bestScore)
        .then(result => console.log('Score submission result:', result))
        .catch(error => console.error('Error during score submission:', error));
    }
  }, [isGameOver, isWalletConnected, walletAddress, bestScore, submitScore]);

  const handleStartGame = async () => {
    if (!isWalletConnected || !wallet.publicKey) {
      connectWallet();
      return;
    }

    setIsTransactionInProgress(true);
    setError(null);

    try {
      const signature = await payForGame(connection, wallet, '2048');
      console.log('Game started. Transaction:', signature);

      setIsGameStarted(true);
      resetGame();
      localStorage.setItem('2048-game-state', 'started');
    } catch (error: any) {
      console.error("Transaction failed:", error);
      setError(error.message || 'Transaction failed. Please try again.');
    } finally {
      setIsTransactionInProgress(false);
    }
  };

  const handleResetGame = async () => {
    if (!isWalletConnected || !wallet.publicKey) {
      connectWallet();
      return;
    }

    setIsTransactionInProgress(true);
    setError(null);

    try {
      const signature = await payForGame(connection, wallet, '2048');
      console.log('Game reset. Transaction:', signature);

      resetGame();
    } catch (error: any) {
      console.error("Payment failed:", error);
      setError(error.message || 'Payment failed. Please try again.');
    } finally {
      setIsTransactionInProgress(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020102] text-white">
      {/* Header */}
      <Header />

      {/* Game Area */}
      <div className="container mx-auto px-4 py-8 pt-24">
        <div className="max-w-2xl mx-auto">
          <div 
            className="rounded-2xl p-6"
            style={{
              background: 'rgba(0, 0, 0, 0.4)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            <div className="flex flex-col gap-4 mb-6">
              <div className="flex justify-between items-center">
                <h1 className="text-4xl font-bold text-white flex items-center">
                  2048
                  <span className="ml-2 cursor-pointer" title="Only network fee required">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#F8A887]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M12 4a8 8 0 100 16 8 8 0 000-16z" />
                    </svg>
                  </span>
                </h1>
                <div className="flex gap-4">
                  <div 
                    className="rounded-lg px-4 py-2"
                    style={{
                      background: 'rgba(0, 0, 0, 0.4)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                  >
                    <p className="text-sm text-[#F8A887] font-medium">Score</p>
                    <p className="text-xl font-bold text-white">{score}</p>
                  </div>
                  <div 
                    className="rounded-lg px-4 py-2"
                    style={{
                      background: 'rgba(0, 0, 0, 0.4)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                  >
                    <p className="text-sm text-[#F8A887] font-medium">Best</p>
                    <p className="text-xl font-bold text-white">{bestScore}</p>
                  </div>
                </div>
              </div>
            </div>

            {error && (
              <div className="mb-4 p-3 rounded-lg bg-red-500/20 border border-red-500/50 text-red-300 text-sm">
                {error}
              </div>
            )}

            {isTransactionInProgress && (
              <div className="mb-4 flex items-center justify-center py-4">
                <Loader text="Processing transaction..." size="md" />
              </div>
            )}

            <div className="flex">
              <div className="relative w-[400px]">
                <Board board={board} />
                
                {isGameOver && (
                  <div className="absolute inset-0 bg-black/70 backdrop-blur-sm rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <h2 className="text-white text-2xl font-bold mb-4">Game Over!</h2>
                      <button
                        onClick={handleResetGame}
                        disabled={isTransactionInProgress}
                        className="btn-figma w-full py-3 font-semibold text-white disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {isTransactionInProgress ? "Processing..." : "Try Again"}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Кнопки для руху */}
              {isGameStarted && (
                <div className="flex flex-col items-center ml-12 justify-center">
                  <button
                    onClick={() => move('up')}
                    className="w-16 h-16 rounded-lg transition-all duration-200 hover:shadow-md active:scale-95 mb-2 flex items-center justify-center"
                    style={{
                      background: 'rgba(0, 0, 0, 0.4)',
                      backdropFilter: 'blur(8px)',
                      WebkitBackdropFilter: 'blur(8px)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                    }}
                  >
                    <ArrowUp className="w-8 h-8 text-[#F8A887]" />
                  </button>
                  <div className="flex gap-2">
                    <button
                      onClick={() => move('left')}
                      className="w-16 h-16 rounded-lg transition-all duration-200 hover:shadow-md active:scale-95 flex items-center justify-center"
                      style={{
                        background: 'rgba(0, 0, 0, 0.4)',
                        backdropFilter: 'blur(8px)',
                        WebkitBackdropFilter: 'blur(8px)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                      }}
                    >
                      <ArrowLeft className="w-8 h-8 text-[#F8A887]" />
                    </button>
                    <button
                      onClick={() => move('down')}
                      className="w-16 h-16 rounded-lg transition-all duration-200 hover:shadow-md active:scale-95 flex items-center justify-center"
                      style={{
                        background: 'rgba(0, 0, 0, 0.4)',
                        backdropFilter: 'blur(8px)',
                        WebkitBackdropFilter: 'blur(8px)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                      }}
                    >
                      <ArrowDown className="w-8 h-8 text-[#F8A887]" />
                    </button>
                    <button
                      onClick={() => move('right')}
                      className="w-16 h-16 rounded-lg transition-all duration-200 hover:shadow-md active:scale-95 flex items-center justify-center"
                      style={{
                        background: 'rgba(0, 0, 0, 0.4)',
                        backdropFilter: 'blur(8px)',
                        WebkitBackdropFilter: 'blur(8px)',
                        border: '1px solid rgba(255, 255, 255, 0.1)',
                      }}
                    >
                      <ArrowRight className="w-8 h-8 text-[#F8A887]" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Кнопка для скидання */}
          <button
            onClick={isGameStarted ? handleResetGame : handleStartGame}
            disabled={isTransactionInProgress || !isWalletConnected}
            className="btn-figma mt-4 w-full py-3 font-semibold text-white disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isTransactionInProgress ? (
              <>
                <Loader size="sm" />
                <span>Processing...</span>
              </>
            ) : (
              <>
                {isGameStarted ? <RotateCcw className="w-5 h-5" /> : null}
                {!isWalletConnected 
                  ? "Connect Wallet to Play"
                  : isGameStarted 
                    ? "Reset Game" 
                    : "Start Game"}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}