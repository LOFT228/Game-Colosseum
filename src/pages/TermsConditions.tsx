import { Header } from '../components/Header';
import { Footer } from '../components/Footer';

export function TermsConditions() {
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
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Terms & Conditions</h1>
            <p className="text-gray-400 mb-6">Last updated: {new Date().toLocaleDateString()}</p>

            <div className="space-y-6 text-gray-300">
              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">1. Acceptance of Terms</h2>
                <p>
                  By accessing and using GameColosseum, you accept and agree to be bound by these Terms & Conditions. If you do not agree, please do not use our platform.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">2. Eligibility</h2>
                <p>
                  You must be at least 18 years old to use GameColosseum. You are responsible for ensuring that your use of our platform complies with all applicable laws in your jurisdiction.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">3. Wallet Connection</h2>
                <p>
                  To use GameColosseum, you must connect a Solana-compatible wallet. You are solely responsible for the security of your wallet and private keys. We do not store or have access to your private keys or seed phrases.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">4. Game Play and Scores</h2>
                <p className="mb-2">When playing games on our platform:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>You agree to play fairly and not use any cheating methods or exploits</li>
                  <li>Scores are recorded and displayed on public leaderboards</li>
                  <li>We reserve the right to remove suspicious or fraudulent scores</li>
                  <li>All games are provided "as is" without warranties</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">5. Blockchain Transactions</h2>
                <p>
                  GameColosseum is built on the Solana blockchain. Any blockchain transactions you initiate are final and cannot be reversed. You are responsible for all transaction fees and any losses resulting from transactions.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">6. Prohibited Activities</h2>
                <p className="mb-2">You agree not to:</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Use automated scripts, bots, or cheats to manipulate game scores</li>
                  <li>Attempt to hack, disrupt, or damage our platform</li>
                  <li>Use our platform for any illegal activities</li>
                  <li>Impersonate other users or provide false information</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">7. Intellectual Property</h2>
                <p>
                  All content on GameColosseum, including games, logos, and designs, is the property of GameColosseum or its licensors. You may not copy, modify, or distribute our content without permission.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">8. Limitation of Liability</h2>
                <p>
                  GameColosseum is provided "as is" without warranties. We are not liable for any losses, damages, or issues arising from your use of our platform, including but not limited to wallet security, blockchain transactions, or game malfunctions.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">9. Changes to Terms</h2>
                <p>
                  We reserve the right to modify these Terms & Conditions at any time. Continued use of our platform after changes constitutes acceptance of the new terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-semibold text-white mb-4">10. Contact</h2>
                <p>
                  For questions about these Terms & Conditions, please contact us through our Discord or Twitter channels.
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

