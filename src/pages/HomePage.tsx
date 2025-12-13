import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { useWallet } from '../context/WalletContext';
import { Gamepad2, Trophy, Zap, Shield } from 'lucide-react';
import FaultyTerminal from '../components/FaultyTerminal';

export function HomePage() {
  const { isWalletConnected } = useWallet();

  return (
    <div className="w-full min-h-screen flex flex-col">
      <Header isLink={false} />
      
      {/* Hero Section */}
      <section className="relative w-full min-h-screen overflow-hidden">
        {/* Faulty Terminal Background */}
        <div className="absolute inset-0 opacity-80 pointer-events-none">
          <FaultyTerminal
            scale={2.7}
            gridMul={[2, 1]}
            digitSize={1.2}
            timeScale={1}
            pause={false}
            scanlineIntensity={1}
            glitchAmount={1}
            flickerAmount={1}
            noiseAmp={1}
            chromaticAberration={0}
            dither={0}
            curvature={0.24}
            tint="#E3943B"
            mouseReact={true}
            mouseStrength={0.5}
            pageLoadAnimation={false}
            brightness={1}
          />
        </div>

        {/* Gradient overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-black/50 to-black/60"></div>

        <div className="relative max-w-6xl mx-auto px-4 py-20 md:py-28 text-center z-10 flex flex-col items-center justify-center min-h-screen">
          <h1 className="text-5xl md:text-7xl font-bold text-main mb-6">
            Game<span className="heading-script">COLOSSEUM</span>
          </h1>
          <p className="text-xl md:text-2xl text-sub mb-8 max-w-3xl mx-auto">
            Compete, win, and earn on Solana. The ultimate gaming arena where skill meets blockchain.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/games"
              className="btn-figma px-8 py-4 font-semibold text-lg"
            >
              Enter The Arena
            </Link>
            {!isWalletConnected && (
              <div className="btn-figma px-8 py-4 font-semibold text-white text-lg cursor-default">
                Connect Wallet to Start
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full px-4 py-16 bg-black/40 relative">
        <div className="max-w-7xl mx-auto">
          <h2 
            className="text-3xl md:text-4xl font-bold text-main text-center mb-8 sticky z-50 bg-black/40 pb-4"
            style={{ top: '100px' }}
          >
            Why <span className="text-accent-italic" style={{ color: '#F8A887' }}>GameColosseum</span>?
          </h2>
          
          <div className="relative" style={{ minHeight: '3000px', paddingTop: '80px' }}>
            <FeatureCard
              index={0}
              icon={<Gamepad2 className="w-16 h-16" />}
              title="Diverse Games"
              description="Multiple games to choose from, with more coming soon. From classic puzzles to action-packed adventures, our growing library offers something for every player. Each game is carefully curated to provide engaging gameplay and fair competition on the Solana blockchain. Whether you prefer strategy, speed, or skill-based challenges, you'll find your perfect match in our collection."
            />
            <FeatureCard
              index={1}
              icon={<Trophy className="w-16 h-16" />}
              title="Leaderboards"
              description="Compete with players worldwide and climb the ranks. Track your progress, compare scores, and see how you stack up against the best. Our global leaderboards update in real-time, giving you instant feedback on your performance and motivating you to improve. Every game session is an opportunity to move up and prove your skills to the community."
            />
            <FeatureCard
              index={2}
              icon={<Zap className="w-16 h-16" />}
              title="Fast & Cheap"
              description="Built on Solana for instant transactions and low fees. Experience lightning-fast gameplay without the high gas costs. Solana's high throughput means your scores are recorded instantly, and you can compete without worrying about expensive transaction fees eating into your rewards. Play more, pay less, enjoy faster."
            />
            <FeatureCard
              index={3}
              icon={<Shield className="w-16 h-16" />}
              title="Secure"
              description="Your wallet, your control. No central authority. We never hold your funds or personal data. All transactions are processed directly through your Solana wallet, ensuring complete transparency and security. Your keys, your coins, your freedom. We're just the platform - you're in full control of your assets and identity."
            />
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="w-full px-4 py-16 bg-black/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-main text-center mb-12">
            How It <span className="heading-italic-serif" style={{ color: '#F8A887' }}>Works</span>
          </h2>
          
          <div 
            className="grid gap-4"
            style={{
              gridTemplateColumns: 'repeat(12, 1fr)',
              gridTemplateRows: 'repeat(8, minmax(140px, auto))',
              minHeight: '900px'
            }}
          >
            <StepCard
              number={1}
              title="Connect Your Wallet"
              description="Use Phantom, Solflare, or any Solana wallet to <span className='text-accent-italic' style={{ color: '#F8A887' }}>get started</span>"
              gridArea="1 / 1 / 5 / 7"
            />
            <StepCard
              number={2}
              title="Choose a Game"
              description="Browse our collection of games and <span className='text-accent-italic' style={{ color: '#F8A887' }}>pick your favorite</span>"
              gridArea="1 / 7 / 3 / 13"
            />
            <StepCard
              number={3}
              title="Play & Compete"
              description="Play games, achieve high scores, and <span className='text-accent-italic' style={{ color: '#F8A887' }}>compete</span> on leaderboards"
              gridArea="3 / 7 / 6 / 10"
            />
            <StepCard
              number={4}
              title="Earn Rewards"
              description="Top players earn <span className='text-accent-italic' style={{ color: '#F8A887' }}>recognition</span> and future rewards"
              gridArea="5 / 1 / 8 / 7"
            />
            <GridBlock 
              gridArea="3 / 10 / 6 / 13" 
              text="Enter the Arena. Prove Your Worth."
            />
            <GridBlock 
              gridArea="6 / 7 / 8 / 10" 
              text="Victory Awaits the Bold"
            />
            <GridBlock 
              gridArea="6 / 10 / 8 / 13" 
              text="Every Champion Started Here"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full px-4 py-20 bg-black/40">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-main mb-6">
            Ready to <span className="text-accent-italic" style={{ color: '#F8A887' }}>Compete</span>?
          </h2>
          <p className="text-xl text-sub mb-8">
            Join the arena and prove your skills
          </p>
          <Link
            to="/games"
            className="btn-figma inline-block font-semibold text-lg text-white"
            style={{
              padding: '16px 32px',
            }}
          >
            Get Started
          </Link>
        </div>
      </section>
      <Footer className="mt-auto" />
    </div>
  );
}

function FeatureCard({ index, icon, title, description }: { index: number; icon: React.ReactNode; title: string; description: string }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!cardRef.current) return;

      const rect = cardRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const cardTop = rect.top;
      
      // Розраховуємо прогрес скролу для цієї картки
      // Коли картка входить у viewport знизу до верху
      const startPoint = windowHeight;
      const endPoint = 120 + (3 - index) * 30;
      const totalDistance = startPoint - endPoint;
      const currentDistance = cardTop - endPoint;
      
      let progress = 1 - (currentDistance / totalDistance);
      progress = Math.max(0, Math.min(1, progress));
      
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Викликаємо одразу для початкового стану

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [index]);

  // Розраховуємо стилі на основі прогресії
  const scale = 0.95 + scrollProgress * 0.05; // Від 0.95 до 1.0
  const opacity = 0.6 + scrollProgress * 0.4; // Від 0.6 до 1.0
  const translateY = (1 - scrollProgress) * 50; // Від 50px до 0px

  return (
    <div
      ref={cardRef}
      className="sticky rounded-xl transition-all duration-300 ease-out"
      style={{
        top: `${120 + (3 - index) * 30}px`,
        padding: '64px 80px',
        minHeight: '350px',
        background: 'rgba(0, 0, 0, 0.4)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        zIndex: 40 + index,
        marginBottom: index === 0 ? '600px' : '0',
        transform: `translateY(${translateY}px) scale(${scale})`,
        opacity: opacity,
      }}
    >
      <div className="flex items-center justify-between gap-16">
        <div className="flex-1">
          <h3 className="text-3xl md:text-4xl font-semibold text-main mb-6">{title}</h3>
          <p className="text-sub text-xl leading-relaxed">{description}</p>
        </div>
        <div className="flex-shrink-0 text-sub">
          {icon}
        </div>
      </div>
    </div>
  );
}

function StepCard({ number, title, description, gridArea }: { number: number; title: string; description: string; gridArea?: string }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="flex flex-col items-start justify-center gap-4 p-8 rounded-xl transition-all duration-400 ease-in-out cursor-pointer"
      style={{
        gridArea: gridArea,
        background: isHovered ? 'rgba(255, 163, 102, 0.3)' : 'rgba(0, 0, 0, 0.6)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        border: `1px solid ${isHovered ? 'rgba(255, 163, 102, 0.3)' : 'rgba(255, 255, 255, 0.1)'}`,
        transition: 'background 0.4s ease, border-color 0.4s ease',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex-shrink-0 w-14 h-14 rounded-full bg-black/60 flex items-center justify-center font-bold text-xl border border-white/10 transition-all duration-400"
        style={{
          background: isHovered ? 'rgba(255, 163, 102, 0.2)' : 'rgba(0, 0, 0, 0.6)',
          borderColor: isHovered ? 'rgba(255, 163, 102, 0.4)' : 'rgba(255, 255, 255, 0.1)',
          color: isHovered ? '#000000' : '#999999',
        }}
      >
        {number}
      </div>
      <div>
        <h3 
          className="text-xl md:text-2xl font-semibold mb-2"
          style={{
            color: isHovered ? '#000000' : '#ffffff',
            transition: 'color 0.4s ease',
          }}
        >
          {title}
        </h3>
        <p 
          className="text-base md:text-lg"
          style={{
            color: isHovered ? '#000000' : '#999999',
            transition: 'color 0.4s ease',
          }}
          dangerouslySetInnerHTML={{ __html: description }} 
        />
      </div>
    </div>
  );
}

function GridBlock({ gridArea, text }: { gridArea: string; text?: string }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="rounded-xl transition-all duration-400 ease-in-out cursor-pointer flex items-center justify-center p-6"
      style={{
        gridArea: gridArea,
        background: isHovered ? 'rgba(255, 163, 102, 0.3)' : 'rgba(0, 0, 0, 0.4)',
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        border: `1px solid ${isHovered ? 'rgba(255, 163, 102, 0.3)' : 'rgba(255, 255, 255, 0.1)'}`,
        transition: 'background 0.4s ease, border-color 0.4s ease',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {text && (
        <p 
          className="text-center font-semibold text-lg md:text-xl lg:text-2xl leading-tight"
          style={{
            color: isHovered ? '#000000' : '#ffffff',
            transition: 'color 0.4s ease',
          }}
        >
          {text}
        </p>
      )}
    </div>
  );
}
