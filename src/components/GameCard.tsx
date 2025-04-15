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
    <div className="bg-[#121318] rounded-[24px] p-4 transition-transform duration-300 hover:scale-105">
      <div className="aspect-square rounded-[24px] bg-[#090A0C] p-4 mb-4 overflow-hidden">
        <div className="w-full h-full overflow-hidden rounded-lg">
          <img 
            src={imageSrc}
            alt={`${title} Game`}
            className="w-full h-full object-cover rounded-lg transition-transform duration-500 ease-in-out hover:scale-110"
          />
        </div>
      </div>
      <div className="text-center mb-3">
        <h3 className="text-xl font-bold text-[#836EF9]">{title}</h3>
      </div>
      <button
        onClick={handleGameClick}
        disabled={!isAvailable}
        className={`
          w-full py-2 rounded-[24px] font-medium transition-all duration-200
          ${!isAvailable 
            ? 'bg-gray-600 text-gray-400 cursor-not-allowed' 
            : isWalletConnected 
              ? 'bg-[#A0055D] hover:bg-[#750545] text-white' 
              : 'bg-[#836EF9] hover:bg-[#200052] text-white'}
              shadow-[0px_1px_1px_0px_rgba(255,255,255,0.12)_inset,0px_1px_2px_0px_rgba(0,0,0,0.08),0px_0px_0px_1px_black]
        `}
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