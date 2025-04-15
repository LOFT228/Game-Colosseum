import { useEffect, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, RotateCcw } from 'lucide-react';
import { ethers } from 'ethers';
import { useNavigate } from 'react-router-dom';
import { Board } from '../components/Board';
import { useGame } from '../hooks/useGame';
import { useWallet } from '../context/WalletContext';
import { Header } from '../components/Header';
import GamePayment from '../artifacts/GamePayment.json'; // Імпортуйте ABI вашого смарт-контракту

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
  const navigate = useNavigate();

  const [isGameStarted, setIsGameStarted] = useState(false);
  const [isTransactionInProgress, setIsTransactionInProgress] = useState(false);
  const [hasAttemptedConnection, setHasAttemptedConnection] = useState(false);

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
    if (!isWalletConnected) {
      connectWallet();
      return;
    }

    if (typeof window.ethereum === 'undefined') {
      console.log('Please install MetaMask!');
      return;
    }

    setIsTransactionInProgress(true);
    try {
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      const contract = new ethers.Contract('0xA48fF22535d2B9b9b6732ac85c07Fdb29Db4c150', GamePayment.abi, signer);

      const tx = await contract.payForGame({
        value: ethers.utils.parseEther("0.002"),
      });
      await tx.wait(); // Чекаємо на підтвердження транзакції

      setIsGameStarted(true);
      resetGame();
      localStorage.setItem('2048-game-state', 'started'); // Зберегти стан гри
    } catch (error) {
      console.error("Payment failed");
    } finally {
      setIsTransactionInProgress(false);
    }
  };

  const handleResetGame = async () => {
    if (!isWalletConnected) {
      connectWallet();
      return;
    }

    if (typeof window.ethereum === 'undefined') {
      console.log('Please install MetaMask!');
      return;
    }

    setIsTransactionInProgress(true);
    try {
      const provider = new ethers.providers.Web3Provider(window.ethereum);
      const signer = provider.getSigner();
      const contract = new ethers.Contract('0xA48fF22535d2B9b9b6732ac85c07Fdb29Db4c150', GamePayment.abi, signer);

      const tx = await contract.payForGame({
        value: ethers.utils.parseEther("0.002"),
      });
      await tx.wait(); // Чекаємо на підтвердження транзакції

      resetGame(); // Скидаємо гру після успішної оплати
    } catch (error) {
      console.error("Payment failed");
    } finally {
      setIsTransactionInProgress(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#1D1B2E] text-white">
      {/* Header */}
      <Header />

      {/* Game Area */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-[#15141c] rounded-2xl p-6">
            <div className="flex flex-col gap-4 mb-6">
              <div className="flex justify-between items-center">
                <h1 className="text-4xl font-bold text-[#836EF9] flex items-center">
                  2048
                  <span className="ml-2 cursor-pointer" title="Each transaction costs: 0.002 MON">
                    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#836EF9]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M12 4a8 8 0 100 16 8 8 0 000-16z" />
                    </svg>
                  </span>
                </h1>
                <div className="flex gap-4">
                  <div className="bg-[#1C1D26] rounded-lg px-4 py-2">
                    <p className="text-sm text-[#836EF9] font-medium">Score</p>
                    <p className="text-xl font-bold text-white">{score}</p>
                  </div>
                  <div className="bg-[#1C1D26] rounded-lg px-4 py-2">
                    <p className="text-sm text-[#836EF9] font-medium">Best</p>
                    <p className="text-xl font-bold text-white">{bestScore}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex">
              <div className="relative w-[400px]">
                <Board board={board} />
                
                {isGameOver && (
                  <div className="absolute inset-0 bg-black/50 backdrop-blur-sm rounded-lg flex items-center justify-center animate-appear">
                    <div className="text-center">
                      <h2 className="text-white text-2xl font-bold mb-4">Game Over!</h2>
                      <button
                        onClick={handleResetGame}
                        disabled={isTransactionInProgress}
                        className={`w-full p-3 bg-[#15141c] rounded-[23px] transition-all duration-200 
                                    ${isTransactionInProgress ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#0f0f1f]'} 
                                    hover:shadow-md active:scale-95 flex items-center justify-center gap-2 text-[#A0055D] font-bold`}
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
                    className="w-16 h-16 bg-[#1C1D26] rounded-lg hover:bg-[#836EF9]/10 transition-all duration-200  hover:shadow-md active:scale-95 mb-2 flex items-center justify-center"
                  >
                    <ArrowUp className="w-8 h-8 text-[#836EF9]" />
                  </button>
                  <div className="flex gap-2">
                    <button
                      onClick={() => move('left')}
                      className="w-16 h-16 bg-[#1C1D26] rounded-lg hover:bg-[#836EF9]/10 transition-all duration-200  hover:shadow-md active:scale-95 flex items-center justify-center"
                    >
                      <ArrowLeft className="w-8 h-8 text-[#836EF9]" />
                    </button>
                    <button
                      onClick={() => move('down')}
                      className="w-16 h-16 bg-[#1C1D26] rounded-lg hover:bg-[#836EF9]/10 transition-all duration-200  hover:shadow-md active:scale-95 flex items-center justify-center"
                    >
                      <ArrowDown className="w-8 h-8 text-[#836EF9]" />
                    </button>
                    <button
                      onClick={() => move('right')}
                      className="w-16 h-16 bg-[#1C1D26] rounded-lg hover:bg-[#836EF9]/10 transition-all duration-200 hover:shadow-md active:scale-95 flex items-center justify-center"
                    >
                      <ArrowRight className="w-8 h-8 text-[#836EF9]" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Кнопка для скидання */}
          <button
            onClick={isGameStarted ? handleResetGame : handleStartGame}
            disabled={isTransactionInProgress}
            className={`mt-4 w-200 p-3 bg-[#15141c] rounded-[23px] transition-all duration-200 
                        ${isTransactionInProgress ? 'opacity-50 cursor-not-allowed' : 'hover:bg-[#0f0f1f]'} 
                        hover:shadow-md active:scale-95 flex items-center justify-center gap-2 text-[#836EF9] font-medium`}
          >
            {isGameStarted ? <RotateCcw className="w-5 h-5" /> : null}
            {isTransactionInProgress ? "Processing..." : isGameStarted ? "Reset Game" : "Start Game"}
          </button>
        </div>
      </div>
    </div>
  );
}