import React, { useEffect, useState } from 'react';
import { Header } from '../components/Header';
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
        const response = await fetch('http://localhost:5000/api/leaderboard');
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
    return `0x${address.substring(2, 6)}...${address.substring(address.length - 4)}`;
  };

  const getRowColor = (index: number) => {
    switch (index) {
      case 0:
        return 'bg-[#6b2d47]';
      case 1:
        return 'bg-[#8b5a2b]';
      case 2:
        return 'bg-[#6b6b2d]';
      default:
        return 'bg-[#2d2d4b]';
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
    <div className="w-full">
      <Header />
      <div className="w-full px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-[#15141c] rounded-2xl p-6">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-4xl font-bold text-[#836EF9]">Leaderboard</h1>
              <button 
                className="bg-[#836EF9] px-4 py-2 rounded-lg hover:bg-[#7a64e0]"
                onClick={() => {
                  setIsLoading(true);
                  fetch('http://localhost:5000/api/leaderboard')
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
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#836EF9]"></div>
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
                              className="flex items-center gap-1 bg-[#1C1D26] px-3 py-1 rounded-lg"
                              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            >
                              {selectedGame ? games.find(g => g.id === selectedGame)?.name || 'Select Game' : 'Select Game'}
                              <ChevronDown className="w-4 h-4" />
                            </button>
                            {isDropdownOpen && games.length > 0 && (
                              <div className="absolute right-0 mt-1 w-40 bg-[#1C1D26] rounded-lg shadow-lg z-10">
                                {games.map(game => (
                                  <div 
                                    key={game.id}
                                    className="px-1 py-2 hover:bg-[#A0055D] rounded-lg cursor-pointer text-center transition-all duration-500"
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
                          className={`${getRowColor(index)} rounded-lg mb-2`}
                        >
                          <td className="px-4 py-3 text-xl font-bold rounded-l-lg">{index + 1}</td>
                          <td className="px-4 py-3">
                            {formatWalletAddress(player.walletAddress)}
                            {player.walletAddress === walletAddress && (
                              <span className="ml-2 text-xs bg-[#836EF9] px-2 py-0.5 rounded-full">You</span>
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
    </div>
  );
}