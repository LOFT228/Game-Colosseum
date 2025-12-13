import React, { useState, useEffect, useRef } from 'react';

interface LoaderProps {
  size?: 'sm' | 'md' | 'lg';
  text?: string;
  fullScreen?: boolean;
  progress?: number; // 0-100
}

export function Loader({ size = 'md', text, fullScreen = false, progress }: LoaderProps) {
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [bokehPositions, setBokehPositions] = useState<Array<{ left: number; top: number; size: number }>>([]);
  const directionsRef = useRef<Array<{ dx: number; dy: number; speed: number }>>([]);

  // Initialize bokeh positions and directions
  useEffect(() => {
    if (fullScreen && bokehPositions.length === 0) {
      const initialPositions = Array.from({ length: 25 }).map(() => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 150 + 80,
      }));
      setBokehPositions(initialPositions);
      
      // Initialize directions for each bubble
      directionsRef.current = initialPositions.map(() => ({
        dx: (Math.random() - 0.5) * 0.5,
        dy: (Math.random() - 0.5) * 0.5,
        speed: 0.2 + Math.random() * 0.3,
      }));
    }
  }, [fullScreen, bokehPositions.length]);

  // Animate bokeh movement - each bubble moves independently
  useEffect(() => {
    if (!fullScreen || bokehPositions.length === 0) return;

    const interval = setInterval(() => {
      setBokehPositions((prev) =>
        prev.map((pos, i) => {
          const dir = directionsRef.current[i];
          if (!dir) return pos;
          
          let newLeft = pos.left + dir.dx * dir.speed;
          let newTop = pos.top + dir.dy * dir.speed;
          
          // Bounce off edges
          if (newLeft <= 0 || newLeft >= 100) {
            dir.dx *= -1;
            newLeft = Math.max(0, Math.min(100, newLeft));
          }
          if (newTop <= 0 || newTop >= 100) {
            dir.dy *= -1;
            newTop = Math.max(0, Math.min(100, newTop));
          }
          
          // Occasionally change direction slightly
          if (Math.random() < 0.05) {
            dir.dx += (Math.random() - 0.5) * 0.1;
            dir.dy += (Math.random() - 0.5) * 0.1;
            // Normalize direction
            const magnitude = Math.sqrt(dir.dx * dir.dx + dir.dy * dir.dy);
            if (magnitude > 0) {
              dir.dx = (dir.dx / magnitude) * 0.5;
              dir.dy = (dir.dy / magnitude) * 0.5;
            }
          }
          
          return {
            ...pos,
            left: newLeft,
            top: newTop,
          };
        })
      );
    }, 50); // Update more frequently for smoother animation

    return () => clearInterval(interval);
  }, [fullScreen, bokehPositions.length]);

  useEffect(() => {
    if (progress !== undefined) {
      setLoadingProgress(progress);
    } else if (fullScreen) {
      // Auto progress for fullscreen loader
      const interval = setInterval(() => {
        setLoadingProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + Math.random() * 15;
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [progress, fullScreen]);

  const currentProgress = progress !== undefined ? progress : loadingProgress;

  // Bokeh background effect (animated)
  const bokehBubbles = bokehPositions.map((pos, i) => {
    const colors = [
      'rgba(59, 130, 246, 0.4)', // blue
      'rgba(236, 72, 153, 0.4)', // pink
      'rgba(34, 197, 94, 0.4)',  // green
      'rgba(251, 191, 36, 0.4)', // yellow
      'rgba(168, 85, 247, 0.4)', // purple
    ];
    const color = colors[i % colors.length];
    
    return (
      <div
        key={i}
        className="absolute rounded-full blur-[60px] transition-all duration-200 ease-out"
        style={{
          width: `${pos.size}px`,
          height: `${pos.size}px`,
          left: `${pos.left}%`,
          top: `${pos.top}%`,
          background: color,
        }}
      />
    );
  });

  const content = (
    <div className="flex flex-col items-center justify-center gap-6 z-10 relative">
      {/* Loading bar container - thicker bar */}
      <div className="w-64 sm:w-80 md:w-96 h-3 bg-white/10 rounded-full overflow-hidden shadow-lg">
        <div
          className="h-full bg-gradient-to-r from-[#F8A887] via-[#FFA366] to-[#F8A887] rounded-full transition-all duration-300 ease-out relative overflow-hidden"
          style={{ width: `${Math.min(100, Math.max(0, currentProgress))}%` }}
        >
          {/* Shine effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer" />
        </div>
      </div>
      
      {text && (
        <p className="text-white/90 font-medium text-sm sm:text-base tracking-wider uppercase">
          {text}
        </p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
        {/* Bokeh background */}
        <div className="absolute inset-0">
          {bokehBubbles}
        </div>
        
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-[#020102]/60" />
        
        {/* Content */}
        {content}
      </div>
    );
  }

  return content;
}

