import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';

export function PrivacyPolicy() {
  return (
    <div className="w-full min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 w-full px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div
            className="rounded-2xl p-8 md:p-12"
            style={{
              background: 'rgba(0, 0, 0, 0.5)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Privacy Policy</h1>
            <p className="text-gray-400 mb-6">Last updated: {new Date().toLocaleDateString()}</p>

            <div className="space-y-6 text-gray-300">
              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">1. Introduction</h2>
                <p>
                  GameColosseum ("we", "our", or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our gaming platform built on the Solana blockchain.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">2. Information We Collect</h2>
                <p className="mb-2">We collect the following types of information:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li><strong>Wallet Address:</strong> Your Solana wallet address when you connect to our platform</li>
                  <li><strong>Game Scores:</strong> Scores and achievements from games you play</li>
                  <li><strong>Transaction Data:</strong> Public blockchain transaction data (when applicable)</li>
                  <li><strong>Usage Data:</strong> Information about how you interact with our platform</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">3. How We Use Your Information</h2>
                <p className="mb-2">We use the collected information for:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Providing and maintaining our gaming services</li>
                  <li>Displaying leaderboards and rankings</li>
                  <li>Improving our platform and user experience</li>
                  <li>Ensuring platform security and preventing fraud</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">4. Blockchain and Data Storage</h2>
                <p>
                  GameColosseum operates on the Solana blockchain. Some data, including wallet addresses and transaction records, are stored on the public blockchain and cannot be deleted. Game scores and leaderboard data are stored off-chain in our databases.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">5. Third-Party Services</h2>
                <p>
                  We use Solana wallet providers (Phantom, Solflare, etc.) for wallet connections. These services have their own privacy policies. We do not have access to your private keys or wallet seed phrases.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">6. Your Rights</h2>
                <p className="mb-2">You have the right to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Access your personal data</li>
                  <li>Request deletion of off-chain data (blockchain data cannot be deleted)</li>
                  <li>Disconnect your wallet at any time</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">7. Contact Us</h2>
                <p>
                  If you have questions about this Privacy Policy, please contact us through our Discord or Twitter channels.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer className="mt-auto" />
    </div>
  );
}

