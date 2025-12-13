# 🎮 GameColosseum

A modern gaming platform built on Solana blockchain. Compete, win, and earn on the fastest blockchain network.

## ✨ Features

- 🎯 **Multiple Games**: Play classic and modern games
- 🏆 **Leaderboards**: Compete with players worldwide
- ⚡ **Fast & Cheap**: Built on Solana for instant transactions
- 🔒 **Secure**: Your wallet, your control
- 💰 **Blockchain Integration**: Direct Solana wallet connection

## 🚀 Deployment on Vercel

### Prerequisites
- Vercel account
- GitHub/GitLab/Bitbucket repository with your code

### Steps to Deploy

1. **Push your code to GitHub**
   ```bash
   git add .
   git commit -m "Ready for Vercel deployment"
   git push
   ```

2. **Import project to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your repository
   - Vercel will auto-detect Vite framework

3. **Configure Environment Variables**
   In Vercel project settings → Environment Variables, add:
   
   ```
   VITE_SOLANA_RPC_URL=https://api.devnet.solana.com
   VITE_BACKEND_URL=https://your-backend-url.com
   ```
   
   **Important**: Replace `your-backend-url.com` with your actual backend API URL.

4. **Deploy**
   - Click "Deploy"
   - Wait for build to complete
   - Your app will be live! 🎉

### Environment Variables

| Variable | Description | Required | Default |
|----------|-------------|----------|---------|
| `VITE_SOLANA_RPC_URL` | Solana RPC endpoint | No | `https://api.devnet.solana.com` |
| `VITE_BACKEND_URL` | Backend API URL | Yes* | - |

*Required if you have a backend API. If not set, API calls will use relative paths (useful if backend is on same domain or using Vercel serverless functions).

### Build Configuration

The project uses:
- **Framework**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Node Version**: 18.x or higher

### Important Notes

1. **SPA Routing**: `vercel.json` is configured to handle client-side routing (all routes redirect to `index.html`)

2. **CORS**: If your backend is on a different domain, make sure it has CORS configured to allow requests from your Vercel domain

3. **HTTPS**: Vercel automatically provides HTTPS, which is required for Solana wallet connections

4. **Environment Variables**: All `VITE_*` variables are exposed to the client. Don't put sensitive data there!

### Troubleshooting

**Build fails?**
- Check Node.js version (should be 18+)
- Ensure all dependencies are in `package.json`
- Check build logs in Vercel dashboard

**Wallet not connecting?**
- Ensure site is served over HTTPS (Vercel does this automatically)
- Check browser console for errors
- Verify `VITE_SOLANA_RPC_URL` is correct

**API calls failing?**
- Verify `VITE_BACKEND_URL` is set correctly
- Check CORS settings on backend
- Check network tab in browser DevTools

## 🛠️ Local Development

```bash
npm install
npm run dev
```

## 📦 Build

```bash
npm run build
npm run preview
```

## 📝 License

MIT







