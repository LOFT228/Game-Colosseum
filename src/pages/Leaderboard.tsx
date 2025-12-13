import React, { useEffect, useState } from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { useWallet } from '../context/WalletContext';
import { ChevronDown } from 'lucide-react';

interface Player {
  walletAddress: string;
  totalScore: number;
  gameScores: {
    [key: string]: number;
  };
}

interface Game {
  id: string;
  name: string;
}

export function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState<Player[]>([]);
  const [games, setGames] = useState<Game[]>([]);
  const [selectedGame, setSelectedGame] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const { walletAddress } = useWallet();

  useEffect(() => {
    const fetchGames = async () => {
      try {
        setGames([{ id: '2048', name: '2048 Game' }]);
      } catch (error) {
        console.error('Failed to fetch games:', error);
      }
    };

    fetchGames();
  }, []);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      setIsLoading(true);
      try {
        const backendUrl = import.meta.env.VITE_BACKEND_URL || '';
        const leaderboardUrl = backendUrl 
          ? `${backendUrl}/api/leaderboard`
          : '/api/leaderboard';
        const response = await fetch(leaderboardUrl);
        const data = await response.json();
        console.log('Leaderboard data received:', data);
        if (Array.isArray(data)) {
          setLeaderboard(data);
        } else {
          console.error('Received non-array data from leaderboard API:', data);
          setLeaderboard([]);
        }
      } catch (error) {
        console.error('Failed to fetch leaderboard:', error);
        setLeaderboard([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLeaderboard();
    
    const interval = setInterval(fetchLeaderboard, 120000);
    return () => clearInterval(interval);
  }, []);

  const formatWalletAddress = (address: string) => {
    // Solana addresses are base58, no 0x prefix
    if (address.length < 8) return address;
    return `${address.substring(0, 4)}...${address.substring(address.length - 4)}`;
  };

  const getRowStyle = (index: number) => {
    switch (index) {
      case 0:
        return {
          background: 'rgba(234, 179, 8, 0.15)',
          border: '1px solid rgba(234, 179, 8, 0.3)',
        };
      case 1:
        return {
          background: 'rgba(156, 163, 175, 0.15)',
          border: '1px solid rgba(156, 163, 175, 0.3)',
        };
      case 2:
        return {
          background: 'rgba(180, 83, 9, 0.15)',
          border: '1px solid rgba(180, 83, 9, 0.3)',
        };
      default:
        return {
          background: 'rgba(0, 0, 0, 0.4)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        };
    }
  };

  const getGameScore = (player: Player, gameId: string | null) => {
    if (!gameId) return '-';
    return player.gameScores[gameId] || 0;
  };

  const handleGameSelect = (gameId: string) => {
    setSelectedGame(gameId);
    setIsDropdownOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (isDropdownOpen && !target.closest('.game-dropdown')) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

  return (
    <div className="w-full min-h-screen flex flex-col">
      <Header />
      <div className="w-full px-4 pt-24 pb-8">
        <div className="max-w-4xl mx-auto">
          <div 
            className="rounded-2xl p-6"
            style={{
              background: 'rgba(0, 0, 0, 0.5)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-4xl font-bold text-white">
                <span className="text-accent-italic" style={{ color: '#F8A887' }}>Leaderboard</span>
              </h1>
              <button 
                className="btn-figma btn-figma-sm px-4 py-2 font-semibold text-white"
                onClick={() => {
                  setIsLoading(true);
                  const backendUrl = import.meta.env.VITE_BACKEND_URL || '';
                  const leaderboardUrl = backendUrl 
                    ? `${backendUrl}/api/leaderboard`
                    : '/api/leaderboard';
                  fetch(leaderboardUrl)
                    .then(res => res.json())
                    .then(data => {
                      console.log('Manual refresh data:', data);
                      if (Array.isArray(data)) {
                        setLeaderboard(data);
                      } else {
                        console.error('Received non-array data on manual refresh:', data);
                        setLeaderboard([]);
                      }
                    })
                    .catch(err => {
                      console.error('Error on manual refresh:', err);
                      setLeaderboard([]);
                    })
                    .finally(() => setIsLoading(false));
                }}
              >
                Refresh
              </button>
            </div>
            
            {isLoading ? (
              <div className="flex justify-center items-center h-64">
                <div 
                  className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2"
                  style={{
                    borderTopColor: 'rgba(255, 255, 255, 0.8)',
                    borderBottomColor: 'rgba(255, 255, 255, 0.2)',
                  }}
                ></div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-lg">
                      <th className="px-4 py-3 text-left">#</th>
                      <th className="px-4 py-3 text-left">Player</th>
                      <th className="px-4 py-3 text-right">Total Score</th>
                      <th className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end">
                          <div className="relative game-dropdown">
                            <button 
                              className="flex items-center gap-1 px-3 py-1 rounded-lg text-white font-medium transition-all duration-200 hover:scale-105"
                              style={{
                                background: 'rgba(0, 0, 0, 0.5)',
                                backdropFilter: 'blur(8px)',
                                WebkitBackdropFilter: 'blur(8px)',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                              }}
                              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            >
                              {selectedGame ? games.find(g => g.id === selectedGame)?.name || 'Select Game' : 'Select Game'}
                              <ChevronDown className="w-4 h-4" />
                            </button>
                            {isDropdownOpen && games.length > 0 && (
                              <div 
                                className="absolute right-0 mt-1 w-40 rounded-lg shadow-lg z-10 overflow-hidden"
                                style={{
                                  background: 'rgba(0, 0, 0, 0.9)',
                                  backdropFilter: 'blur(12px)',
                                  WebkitBackdropFilter: 'blur(12px)',
                                  border: '1px solid rgba(255, 255, 255, 0.15)',
                                }}
                              >
                                {games.map(game => (
                                  <div 
                                    key={game.id}
                                    className="px-1 py-2 rounded-lg cursor-pointer text-center transition-all duration-200 hover:scale-105 text-white"
                                    style={{
                                      background: selectedGame === game.id ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                                    }}
                                    onMouseEnter={(e) => {
                                      if (selectedGame !== game.id) {
                                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                                      }
                                    }}
                                    onMouseLeave={(e) => {
                                      if (selectedGame !== game.id) {
                                        e.currentTarget.style.background = 'transparent';
                                      }
                                    }}
                                    onClick={() => handleGameSelect(game.id)}
                                  >
                                    {game.name}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </th>
                    </tr>
                  </thead>
                  <tbody className="space-y-2">
                    {leaderboard.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="px-4 py-8 text-center text-gray-500">
                          No scores yet. Be the first to play!
                        </td>
                      </tr>
                    ) : (
                      leaderboard.map((player, index) => (
                        <tr 
                          key={player.walletAddress} 
                          className="rounded-lg mb-2 transition-all duration-200 hover:scale-[1.01]"
                          style={getRowStyle(index)}
                        >
                          <td className="px-4 py-3 text-xl font-bold rounded-l-lg">{index + 1}</td>
                          <td className="px-4 py-3">
                            <span className="font-mono">{formatWalletAddress(player.walletAddress)}</span>
                            {player.walletAddress === walletAddress && (
                              <span 
                                className="ml-2 text-xs px-2 py-0.5 rounded-full text-white font-semibold"
                                style={{
                                  background: 'rgba(255, 255, 255, 0.15)',
                                  border: '1px solid rgba(255, 255, 255, 0.3)',
                                }}
                              >
                                You
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3 text-right font-bold">{player.totalScore}</td>
                          <td className="px-4 py-3 text-right font-bold rounded-r-lg">
                            {getGameScore(player, selectedGame)}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer className="mt-auto" />
    </div>
  );
}