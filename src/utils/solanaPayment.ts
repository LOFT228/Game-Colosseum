import { Connection, Transaction } from '@solana/web3.js';

/**
 * Start a game - just pay network fee (no additional payment)
 * This creates a minimal transaction that only pays for network fees
 * @param connection Solana connection
 * @param wallet Wallet adapter (from @solana/wallet-adapter-react)
 * @param gameType Type of game (for logging purposes)
 */
export async function payForGame(
  connection: Connection,
  wallet: any,
  gameType: string
): Promise<string> {
  if (!wallet.publicKey || !wallet.sendTransaction) {
    throw new Error('Wallet not connected');
  }

  // Create a minimal transaction that only pays network fees
  // We use a simple transaction with no instructions (just pays fee)
  const transaction = new Transaction();

  // Get recent blockhash
  const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash();
  transaction.recentBlockhash = blockhash;
  transaction.feePayer = wallet.publicKey;

  // Sign and send transaction (only network fee will be charged)
  const signature = await wallet.sendTransaction(transaction, connection);
  
  // Wait for confirmation
  await connection.confirmTransaction({
    blockhash,
    lastValidBlockHeight,
    signature,
  }, 'confirmed');

  console.log(`Game ${gameType} started. Transaction: ${signature}`);
  return signature;
}

