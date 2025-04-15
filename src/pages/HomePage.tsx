import React from 'react';
import { useWallet } from '../context/WalletContext';
import { GameCard } from '../components/GameCard';
import { Header } from '../components/Header';

export function HomePage() {
  const { addNetworkToMetaMask } = useWallet();

  const games = [
    {
      title: "2048",
      imageSrc: "https://images.unsplash.com/vector-1741387883921-e176ef9db6bb?q=80&w=2068&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      path: "/game/2048",
      isAvailable: true
    },
    {
      title: "Next Game",
      imageSrc: "https://images.unsplash.com/vector-1741387883927-8a32740a2596?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwcm9maWxlLXBhZ2V8Mnx8fGVufDB8fHx8fA%3D%3D",
      path: "/game/snake",
      isAvailable: false
    }
  ];

  return (
    <div className="w-full">
      <Header isLink={false} />
      <div className="w-full px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-14">
            {games.map((game, index) => (
              <GameCard 
                key={index}
                title={game.title}
                imageSrc={game.imageSrc}
                path={game.path}
                isAvailable={game.isAvailable}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

    // {
    //   title: "Tetris",
    //   imageSrc: "https://images.unsplash.com/photo-1642068131493-2a6f0c2a2d2b?q=80&w=300&h=300&auto=format&fit=crop",
    //   path: "/game/tetris",
    //   isAvailable: false
    // },
    // {
    //   title: "Minesweeper",
    //   imageSrc: "https://images.unsplash.com/photo-1611996575749-79a3a250f948?q=80&w=300&h=300&auto=format&fit=crop",
    //   path: "/game/minesweeper",
    //   isAvailable: false
    // }
 

    //  {/* Games Grid */}
    //  <div className="container mx-auto px-4 py-8">
    //  <div className="flex justify-start mb-6">
    //    {/* <button
    //      onClick={addNetworkToMetaMask}
    //      className="px-4 py-2 rounded-lg font-medium bg-blue-500 text-black hover:bg-purple-600 transition-all duration-200"
    //    >
    //      Add Network to MetaMask
    //    </button> */}
    //  </div>
    //  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-14" >
    //    {games.map((game, index) => (
    //      <GameCard 
    //        key={index}
    //        title={game.title}
    //        imageSrc={game.imageSrc}
    //        path={game.path}
    //        isAvailable={game.isAvailable}