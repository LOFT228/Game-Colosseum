import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { WalletMultiButton, useWalletModal } from '@solana/wallet-adapter-react-ui';
import { useWallet } from '../context/WalletContext';
import { Avatar } from './Avatar';
import { Gamepad2 } from 'lucide-react';
import logo from '../assets/logo.svg';

interface HeaderProps {
  isLink?: boolean;
}

export function Header({ isLink = true }: HeaderProps) {
  const { isWalletConnected, walletAddress, balance, disconnectWallet } = useWallet();
  const location = useLocation();
  const { setVisible } = useWalletModal();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const Logo = () => (
    <div className="flex items-center">
      <img 
        src={logo} 
        alt="GameColosseum Logo" 
        className="h-12 w-auto"
        style={{ maxHeight: '48px' }}
      />
    </div>
  );

  const isGamesActive = location.pathname === '/games';

  return (
    <header
      className="fixed top-4 left-0 right-0 z-50 bg-transparent pointer-events-none"
      style={{ backdropFilter: 'none', WebkitBackdropFilter: 'none' }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 pointer-events-auto">
          {/* Left: Games tab */}
          <div className="flex items-center gap-6">
            <Link
              to="/games"
              className={`btn-figma btn-figma-sm flex items-center gap-2 text-white font-medium ${
                isGamesActive ? 'opacity-100' : 'opacity-70 hover:opacity-100'
              }`}
            >
              <Gamepad2 className="w-5 h-5" />
              <span className="hidden sm:inline">Games</span>
            </Link>
          </div>

          {/* Center: Logo */}
          <div className="absolute left-1/2 transform -translate-x-1/2">
            {isLink ? (
              <Link to="/" className="flex items-center gap-2">
                <Logo />
              </Link>
            ) : (
              <div className="flex items-center gap-2">
                <Logo />
              </div>
            )}
          </div>

          {/* Right: Balance + Wallet/Avatar */}
          <div className="flex items-center gap-3">
            {isWalletConnected && balance !== null && (
              <div className="btn-figma btn-figma-sm text-white font-medium flex items-center gap-2">
                <span className="text-yellow-400 font-bold">●</span>
                <span className="font-semibold">{balance.toFixed(4)}</span>
                <span className="text-gray-300 text-sm">SOL</span>
              </div>
            )}
            
            {isWalletConnected && walletAddress ? (
              <div className="flex items-center gap-2">
                <div className="relative">
                  <button
                    onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                    className="flex items-center gap-3 px-5 py-2 rounded-full"
                    style={{
                      background: 'linear-gradient(180deg, #1b1b1b 0%, #2c2c2c 100%)',
                      backdropFilter: 'blur(12px)',
                      WebkitBackdropFilter: 'blur(12px)',
                      boxShadow: '0px 64px 154px rgba(0, 0, 0, 0.3), inset 0px 24px 54px rgba(255, 255, 255, 0.1), inset 0px 3px 85px rgba(255, 255, 255, 0.3)',
                      border: '1px solid #ff9c46',
                    }}
                  >
                    <Avatar address={walletAddress} size="sm" />
                    <span className="text-white font-semibold">Profile</span>
                    <svg width="12" height="8" viewBox="0 0 12 8" fill="none" xmlns="http://www.w3.org/2000/svg" className={`transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`}>
                      <path d="M1 1.5L6 6.5L11 1.5" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                  {isDropdownOpen && (
                    <div
                      className="absolute right-0 top-full mt-2 z-50 min-w-[200px] rounded-2xl overflow-hidden"
                      style={{
                        background: 'linear-gradient(180deg, #1b1b1b 0%, #2c2c2c 100%)',
                        boxShadow: '0px 64px 154px rgba(0, 0, 0, 0.3), inset 0px 24px 54px rgba(255, 255, 255, 0.1), inset 0px 3px 85px rgba(255, 255, 255, 0.3)',
                        border: '1px solid #ff9c46',
                      }}
                    >
                      <ul className="flex flex-col text-white">
                        <li className="px-4 py-3 opacity-60 cursor-not-allowed select-none">Settings</li>
                        <li className="px-4 py-3 opacity-60 cursor-not-allowed select-none">Achievements</li>
                        <li
                          className="px-4 py-3 hover:bg-white/5 cursor-pointer"
                          onClick={async () => {
                            await disconnectWallet();
                            setTimeout(() => {
                              setVisible(true);
                            }, 50);
                            setIsDropdownOpen(false);
                          }}
                        >
                          Change wallet
                        </li>
                        <li
                          className="px-4 py-3 hover:bg-white/5 cursor-pointer"
                          onClick={async () => {
                            await disconnectWallet();
                            setIsDropdownOpen(false);
                          }}
                        >
                          Log out
                        </li>
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="btn-figma btn-figma-sm overflow-hidden">
                <WalletMultiButton className="!bg-transparent !text-white hover:!bg-transparent !border-0 !rounded-full !font-medium !shadow-none !h-auto !py-2" />
              </div>
            )}
          </div>
        </div>
    </header>
  );
}
