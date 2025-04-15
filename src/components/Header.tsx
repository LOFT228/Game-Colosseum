import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle, LogOut, Wallet } from 'lucide-react';
import { useWallet } from '../context/WalletContext';

// Remove logo imports and use CDN URLs for now
// Fix the Phantom logo path to use a relative path
const PHANTOM_LOGO = "/ph.png"; // Assuming the image is in the public folder
const METAMASK_LOGO = "https://upload.wikimedia.org/wikipedia/commons/3/36/MetaMask_Fox.svg";

interface HeaderProps {
  isLink?: boolean;
}

export function Header({ isLink = true }: HeaderProps) {
  const { isWalletConnected, walletAddress, connectWallet, disconnectWallet, walletType } = useWallet();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  // Format wallet address to show only first 6 and last 4 characters
  const formatWalletAddress = (address: string | null) => {
    if (!address) return '';
    return `${address.substring(0, 6)}...${address.substring(address.length - 4)}`;
  };

  const Logo = () => (
    <img src="/logo.svg" alt="Monad Playground" />
  );

  const handleWalletSelect = async (type: 'phantom' | 'metamask') => {
    setIsDropdownOpen(false);
    await connectWallet(type);
  };

  return (
    <header className="border-b border-gray-800 backdrop-blur-sm"
      style={{
        background: "linear-gradient(180deg, rgba(11, 12, 14, 0.15) 0%, rgba(0, 0, 0, 0.50) 100%), rgba(27, 24, 34, 0.90)",
        backdropFilter: "blur(2px)"
      }}
    >
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {isLink ? (
          <Link to="/" className="flex items-center gap-2">
            <Logo />
          </Link>
        ) : (
          <a href="/" className="flex items-center gap-2">
            <Logo />
          </a>
        )}
        <Link to="/leaderboard" className="text-purple-500 bg-purple-500/20 px-2 py-1 rounded-lg hover:text-purple-400 transition-all duration-900 mr-auto ml-5 font-medium ">Leaderboard</Link>
        <div className="flex items-center gap-3">
          <div className="text-purple-500 bg-purple-500/20 px-2 py-1 rounded-lg hover:text-purple-400 opacity-40 transition-all duration-900 mr-auto ml-5 font-medium cursor-not-allowed">
            <a href="https://" target="_blank" rel="noopener noreferrer" className="flex items-center cursor-not-allowed">
              <span title="the page is prepared">Need Help</span>
              <HelpCircle className="w-5 h-5 ml-1" />
            </a>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <button
                onClick={() => !isWalletConnected && setIsDropdownOpen(!isDropdownOpen)}
                className={`
                  px-4 py-2 rounded-lg font-medium
                  flex items-center gap-2
                  shadow-[inset_0px_1px_1px_rgba(255,255,255,0.12),0px_1px_2px_rgba(0,0,0,0.08),0px_0px_0px_1px_black]
                  transition-all duration-200
                  ${isWalletConnected 
                    ? 'bg-[#836EF9] text-purple-100'
                    : 'bg-[#836EF9] text-white hover:bg-[#200052]'}
                  hover:shadow-md
                  active:scale-95
                `}
              >
                <Wallet className="w-5 h-5" />
                {isWalletConnected ? formatWalletAddress(walletAddress) : 'Connect Wallet'}
              </button>

              {/* Wallet Selection Dropdown */}
              {isDropdownOpen && !isWalletConnected && (
                <div className="absolute top-full left-0 mt-2 p-2 bg-[#1A1A1A] rounded-lg shadow-lg z-50">
                  <div className="flex gap-4">
                    <button
                      onClick={() => handleWalletSelect('phantom')}
                      className="p-2 hover:bg-[#2A2A2A] rounded-lg transition-all"
                      title="Phantom"
                    >
                      <img src={PHANTOM_LOGO} alt="Phantom" className="w-8 h-8" />
                    </button>
                    <button
                      onClick={() => handleWalletSelect('metamask')}
                      className="p-2 hover:bg-[#2A2A2A] rounded-lg transition-all"
                      title="MetaMask"
                    >
                      <img src={METAMASK_LOGO} alt="MetaMask" className="w-8 h-8" />
                    </button>
                  </div>
                </div>
              )}
            </div>
            {isWalletConnected && (
              <button
                onClick={disconnectWallet}
                className="w-9 h-9 rounded-lg bg-red-500/10 flex items-center justify-center hover:bg-red-500/20 transition-all duration-200 text-red-400 hover:text-red-300"
                title="Disconnect Wallet"
              >
                <LogOut className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}