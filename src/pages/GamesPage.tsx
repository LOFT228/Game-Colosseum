import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { GameCard } from '../components/GameCard';

export function GamesPage() {
  const games = [
    {
      title: "2048",
      imageSrc: "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1000&auto=format&fit=crop",
      path: "/game/2048",
      isAvailable: true,
      description: "Classic number puzzle game"
    },
    {
      title: "Coming Soon",
      imageSrc: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1000&auto=format&fit=crop",
      path: "#",
      isAvailable: false,
      description: "More games coming soon"
    }
  ];

  return (
    <div className="w-full min-h-screen flex flex-col">
      <Header />
      <div className="w-full px-4 pt-24 pb-20 flex-1">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
            <span className="text-accent-italic" style={{ color: '#F8A887' }}>Games</span>
          </h1>
          <p className="text-gray-400 mb-8">Choose your game and compete on Solana</p>
          
          <div
            className="rounded-3xl p-8"
            style={{
              background: 'rgba(0, 0, 0, 0.4)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              boxShadow: '0px 6px 4px rgba(0, 0, 0, 0.1), inset -1px -1px 0.5px rgba(255, 255, 255, 0.25), inset 1px 1px 0.5px rgba(255, 255, 255, 0.8)',
            }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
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
      <Footer className="mt-auto" />
    </div>
  );
}


