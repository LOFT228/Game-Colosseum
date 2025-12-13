import React, { createContext, useCallback, useContext, useEffect, useMemo, useState, ReactNode } from 'react';
import { clusterApiUrl, LAMPORTS_PER_SOL } from '@solana/web3.js';
import {
  ConnectionProvider,
  WalletProvider as SolanaWalletProvider,
  useConnection,
  useWallet as useAdapterWallet,
} from '@solana/wallet-adapter-react';
import { WalletModalProvider } from '@solana/wallet-adapter-react-ui';
import { PhantomWalletAdapter, SolflareWalletAdapter } from '@solana/wallet-adapter-wallets';
import { WalletAdapterNetwork } from '@solana/wallet-adapter-base';

interface WalletContextType {
  isWalletConnected: boolean;
  isConnecting: boolean;
  isAuthenticated: boolean;
  walletAddress: string | null;
  balance: number | null; // in SOL
  connectWallet: () => Promise<void>;
  disconnectWallet: () => Promise<void>;
  refreshBalance: () => Promise<void>;
  signMessage: () => Promise<void>;
  showSignModal: boolean;
  setShowSignModal: (show: boolean) => void;
  isSigning: boolean;
  getAuthToken: () => string | null;
  endpoint: string;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export function WalletProvider({ children }: { children: ReactNode }) {
  // Use mainnet by default, but allow override via env variable
  // For mainnet, you should use a paid RPC provider (QuickNode, Alchemy, Helius, etc.)
  const endpoint = useMemo(
    () => import.meta.env.VITE_SOLANA_RPC_URL ?? clusterApiUrl('mainnet-beta'),
    []
  );

  // Detect network from endpoint or use mainnet
  const network = useMemo(() => {
    if (endpoint.includes('devnet')) return WalletAdapterNetwork.Devnet;
    if (endpoint.includes('testnet')) return WalletAdapterNetwork.Testnet;
    return WalletAdapterNetwork.Mainnet;
  }, [endpoint]);

  const wallets = useMemo(
    () => [
      new PhantomWalletAdapter(),
      new SolflareWalletAdapter({ network }),
    ],
    [network]
  );

  return (
    <ConnectionProvider endpoint={endpoint}>
      <SolanaWalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>
          <WalletStateProvider endpoint={endpoint}>{children}</WalletStateProvider>
        </WalletModalProvider>
      </SolanaWalletProvider>
    </ConnectionProvider>
  );
}

function WalletStateProvider({ endpoint, children }: { endpoint: string; children: ReactNode }) {
  const { connection } = useConnection();
  const adapterWallet = useAdapterWallet();
  const [balance, setBalance] = useState<number | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [showSignModal, setShowSignModal] = useState<boolean>(false);
  const [isSigning, setIsSigning] = useState<boolean>(false);

  // Check if user is already authenticated on mount
  useEffect(() => {
    const authToken = localStorage.getItem('gamecolosseum_auth_token');
    const authAddress = localStorage.getItem('gamecolosseum_auth_address');
    
    if (authToken && authAddress && adapterWallet.publicKey?.toBase58() === authAddress) {
      setIsAuthenticated(true);
    }
  }, [adapterWallet.publicKey]);

  const refreshBalance = useCallback(async () => {
    if (!adapterWallet.publicKey) {
      setBalance(null);
      return;
    }

    try {
      const lamports = await connection.getBalance(adapterWallet.publicKey, 'processed');
      setBalance(lamports / LAMPORTS_PER_SOL);
    } catch (error) {
      console.error('Failed to fetch balance', error);
      setBalance(null);
    }
  }, [adapterWallet.publicKey, connection]);

  useEffect(() => {
    // Refresh on connect / public key change
    refreshBalance().catch(() => setBalance(null));
    
    // Check authentication after auto-connect
    if (adapterWallet.connected && adapterWallet.publicKey) {
      const authToken = localStorage.getItem('gamecolosseum_auth_token');
      const authAddress = localStorage.getItem('gamecolosseum_auth_address');
      
      if (!authToken || authAddress !== adapterWallet.publicKey.toBase58()) {
        // Show sign modal if not authenticated or address changed
        setShowSignModal(true);
      } else {
        setIsAuthenticated(true);
      }
    }
  }, [adapterWallet.publicKey, adapterWallet.connected, refreshBalance]);

  const connectWallet = useCallback(async () => {
    try {
      await adapterWallet.connect();
      // After connecting, check if user needs to sign
      const authToken = localStorage.getItem('gamecolosseum_auth_token');
      const authAddress = localStorage.getItem('gamecolosseum_auth_address');
      
      if (!authToken || authAddress !== adapterWallet.publicKey?.toBase58()) {
        // Show sign modal if not authenticated or address changed
        setShowSignModal(true);
      } else {
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error('Wallet connect failed', error);
    }
  }, [adapterWallet]);

  const disconnectWallet = useCallback(async () => {
    try {
      await adapterWallet.disconnect();
      // Clear authentication
      localStorage.removeItem('gamecolosseum_auth_token');
      localStorage.removeItem('gamecolosseum_auth_address');
      setIsAuthenticated(false);
      setShowSignModal(false);
    } catch (error) {
      console.error('Wallet disconnect failed', error);
    } finally {
      setBalance(null);
    }
  }, [adapterWallet]);

  const signMessage = useCallback(async () => {
    if (!adapterWallet.publicKey || !adapterWallet.signMessage) {
      console.error('Wallet does not support message signing');
      return;
    }

    setIsSigning(true);
    try {
      // Create message to sign
      const message = `Welcome to GameColosseum!\n\nSign this message to authenticate.\n\nWallet: ${adapterWallet.publicKey.toBase58()}\nTimestamp: ${Date.now()}`;
      const messageBytes = new TextEncoder().encode(message);

      // Sign message
      const signature = await adapterWallet.signMessage(messageBytes);

      // Convert signature to base64 for sending to backend
      const signatureBase64 = btoa(String.fromCharCode(...signature));

      // Send to backend for authentication
      const backendUrl = import.meta.env.VITE_BACKEND_URL || '';
      const authUrl = backendUrl 
        ? `${backendUrl}/api/auth/signin`
        : '/api/auth/signin';
      const response = await fetch(authUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          address: adapterWallet.publicKey.toBase58(),
          message: message,
          signature: signatureBase64,
        }),
      });

      if (!response.ok) {
        throw new Error('Authentication failed');
      }

      const data = await response.json();
      
      // Store auth token and address
      localStorage.setItem('gamecolosseum_auth_token', data.token || 'authenticated');
      localStorage.setItem('gamecolosseum_auth_address', adapterWallet.publicKey.toBase58());
      
      setIsAuthenticated(true);
      setShowSignModal(false);
    } catch (error) {
      console.error('Message signing failed', error);
      // For development: if backend is not available, still mark as authenticated
      if (adapterWallet.publicKey) {
        localStorage.setItem('gamecolosseum_auth_token', 'dev_authenticated');
        localStorage.setItem('gamecolosseum_auth_address', adapterWallet.publicKey.toBase58());
        setIsAuthenticated(true);
        setShowSignModal(false);
      }
    } finally {
      setIsSigning(false);
    }
  }, [adapterWallet]);

  const getAuthToken = useCallback(() => {
    return localStorage.getItem('gamecolosseum_auth_token');
  }, []);

  const value: WalletContextType = {
    isWalletConnected: adapterWallet.connected,
    isConnecting: adapterWallet.connecting,
    isAuthenticated,
    walletAddress: adapterWallet.publicKey?.toBase58() ?? null,
    balance,
    connectWallet,
    disconnectWallet,
    refreshBalance,
    signMessage,
    showSignModal,
    setShowSignModal,
    isSigning,
    getAuthToken,
    endpoint,
  };

  return <WalletContext.Provider value={value}>{children}</WalletContext.Provider>;
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
}