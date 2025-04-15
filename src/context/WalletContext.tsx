import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface WalletContextType {
  isWalletConnected: boolean;
  walletAddress: string | null;
  connectWallet: (walletType?: 'phantom' | 'metamask') => Promise<void>;
  disconnectWallet: () => void;
  addNetworkToMetaMask: () => Promise<void>;
  walletType: 'phantom' | 'metamask' | null;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

// Define window.ethereum type for TypeScript
declare global {
  interface Window {
    ethereum?: {
      request: (args: { method: string; params?: any[] }) => Promise<any>;
      on: (event: string, callback: (...args: any[]) => void) => void;
      removeListener: (event: string, callback: (...args: any[]) => void) => void;
      isMetaMask?: boolean;
      isPhantom?: boolean;
    };
    phantom?: {
      ethereum?: {
        isPhantom?: boolean;
        request: (args: { method: string; params?: any[] }) => Promise<any>;
        on: (event: string, callback: (...args: any[]) => void) => void;
      };
    };
  }
}

// Monad Testnet network parameters
const MONAD_TESTNET_PARAMS = {
  chainId: '0x279F',
  chainName: 'Monad Testnet',
  rpcUrls: ['https://testnet-rpc.monad.xyz/'],
  nativeCurrency: {
    name: 'MON',
    symbol: 'MON',
    decimals: 18,
  },
  blockExplorerUrls: ['https://testnet.monadexplorer.com/'],
};

export function WalletProvider({ children }: { children: ReactNode }) {
  const [isWalletConnected, setIsWalletConnected] = useState<boolean>(false);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [walletType, setWalletType] = useState<'phantom' | 'metamask' | null>(null);

  // Check wallet connection status on mount
  useEffect(() => {
    const checkWalletConnection = async () => {
      if (typeof window !== 'undefined' && window.ethereum) {
        try {
          const accounts = await window.ethereum.request({ method: 'eth_accounts' });
          if (accounts && accounts.length > 0) {
            setIsWalletConnected(true);
            setWalletAddress(accounts[0]);
            
            // Determine wallet type
            if (window.ethereum.isMetaMask) {
              setWalletType('metamask');
            } else if (window.ethereum.isPhantom) {
              setWalletType('phantom');
            }
          }
        } catch (error) {
          console.error('Error checking wallet connection:', error);
        }
      }
    };

    checkWalletConnection();

    // Listen for account changes
    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length > 0) {
        setIsWalletConnected(true);
        setWalletAddress(accounts[0]);
      } else {
        setIsWalletConnected(false);
        setWalletAddress(null);
      }
    };

    if (typeof window !== 'undefined' && window.ethereum) {
      window.ethereum.on('accountsChanged', handleAccountsChanged);
    }

    return () => {
      // Clean up listeners
      if (typeof window !== 'undefined' && window.ethereum && window.ethereum.removeListener) {
        window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
      }
    };
  }, []);

  // Function to switch to Monad Testnet
  const switchToMonadTestnet = async (provider: any) => {
    if (!provider) return false;
    
    try {
      // Try to switch to the Monad Testnet
      await provider.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: MONAD_TESTNET_PARAMS.chainId }],
      });
      return true;
    } catch (switchError: any) {
      // This error code indicates that the chain has not been added to the wallet
      if (switchError.code === 4902) {
        try {
          await provider.request({
            method: 'wallet_addEthereumChain',
            params: [MONAD_TESTNET_PARAMS],
          });
          return true;
        } catch (addError) {
          console.error('Failed to add Monad Testnet:', addError);
          return false;
        }
      } else {
        console.error('Failed to switch to Monad Testnet:', switchError);
        return false;
      }
    }
  };

  const connectWallet = async (type: 'phantom' | 'metamask' = 'metamask') => {
    setWalletType(type);
    
    if (type === 'metamask') {
      // MetaMask connection logic - keep as is with network switching
      if (typeof window !== 'undefined' && window.ethereum) {
        try {
          // First, switch to Monad Testnet
          const switched = await switchToMonadTestnet(window.ethereum);
          if (!switched) {
            console.error('Failed to switch to Monad Testnet');
            return;
          }
          
          // Then connect the wallet
          const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
          setIsWalletConnected(true);
          setWalletAddress(accounts[0]);
          console.log(`Connected to MetaMask with address: ${accounts[0]}`);
        } catch (error) {
          console.error('User rejected connection or network switch');
        }
      } else {
        window.open('https://metamask.io/download/', '_blank');
        console.error('MetaMask is not installed');
      }
    } else if (type === 'phantom') {
      // Simplified Phantom connection logic - just get EVM address without network switching
      try {
        console.log("Connecting to Phantom EVM...");
        
        // Check if Phantom is installed
        if (typeof window !== 'undefined' && window.phantom?.ethereum) {
          // Get Phantom's ethereum provider
          const phantomProvider = window.phantom.ethereum;
          
          // Just connect without forcing network switch
          const accounts = await phantomProvider.request({ method: 'eth_requestAccounts' });
          
          if (accounts && accounts.length > 0) {
            setIsWalletConnected(true);
            setWalletAddress(accounts[0]);
            console.log(`Connected to Phantom EVM with address: ${accounts[0]}`);
          }
        } else {
          window.open('https://phantom.app/', '_blank');
          console.error('Phantom is not installed');
        }
      } catch (error) {
        console.error('Error connecting to Phantom:', error);
      }
    }
  };

  const disconnectWallet = () => {
    setIsWalletConnected(false);
    setWalletAddress(null);
    setWalletType(null);
  };

  const addNetworkToMetaMask = async () => {
    if (typeof window === 'undefined' || !window.ethereum) {
      console.error('EVM wallet is not installed');
      return;
    }
    
    try {
      await window.ethereum.request({
        method: 'wallet_addEthereumChain',
        params: [MONAD_TESTNET_PARAMS],
      });
    } catch (error) {
      console.error('Failed to add network:', error);
    }
  };

  return (
    <WalletContext.Provider value={{ 
      isWalletConnected, 
      walletAddress, 
      connectWallet, 
      disconnectWallet, 
      addNetworkToMetaMask,
      walletType 
    }}>
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
}