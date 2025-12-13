import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useWallet } from '../context/WalletContext';

interface GameCardProps {
  title: string;
  imageSrc: string;
  path: string;
  isAvailable: boolean;
}

export function GameCard({ title, imageSrc, path, isAvailable }: GameCardProps) {
  const { isWalletConnected, connectWallet } = useWallet();
  const navigate = useNavigate();

  const handleGameClick = () => {
    if (!isAvailable) return;
    
    if (isWalletConnected) {
      navigate(path);
    } else {
      connectWallet();
    }
  };

  return (
    <div 
      className="rounded-2xl p-4 transition-all duration-300 hover:scale-105"
      style={{
        background: 'rgba(30, 30, 46, 0.4)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        border: '1px solid rgba(59, 130, 246, 0.1)',
      }}
    >
      <div className="aspect-square rounded-xl bg-black/20 p-4 mb-4 overflow-hidden">
        <div className="w-full h-full overflow-hidden rounded-lg">
          <img 
            src={imageSrc}
            alt={`${title} Game`}
            className="w-full h-full object-cover rounded-lg transition-transform duration-500 ease-in-out hover:scale-110"
          />
        </div>
      </div>
      <div className="text-center mb-3">
        <h3 className="text-xl font-bold text-white">{title}</h3>
      </div>
      <button
        onClick={handleGameClick}
        disabled={!isAvailable}
        className={`btn-figma w-full py-3 font-semibold text-white ${
          !isAvailable ? 'opacity-50 cursor-not-allowed' : ''
        }`}
      >
        {!isAvailable 
          ? 'Coming Soon' 
          : isWalletConnected 
            ? 'Play' 
            : 'Connect Wallet to Play'}
      </button>
    </div>
  );
}