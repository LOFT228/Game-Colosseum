import { useEffect, useRef } from 'react';

interface PixelDotsProps {
  density?: number;
  dotSize?: number;
  color?: string;
  opacity?: number;
}

export function PixelDots({ 
  density = 0.3, 
  dotSize = 2, 
  color = 'rgba(255, 255, 255, 0.1)',
  opacity = 0.15
}: PixelDotsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Використовуємо більш яскравий колір для кращої видимості
      ctx.fillStyle = `rgba(255, 255, 255, ${opacity})`;
      
      // Створюємо структуровані паттерни з крапок
      const spacing = 20; // Відстань між крапками
      const cols = Math.floor(canvas.width / spacing);
      const rows = Math.floor(canvas.height / spacing);
      
      // Створюємо паттерни - деякі області більш щільні
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          // Випадковість для створення паттернів
          const rand = Math.random();
          
          // Створюємо зони з різною щільністю
          const centerX = canvas.width / 2;
          const centerY = canvas.height / 2;
          const distFromCenter = Math.sqrt(
            Math.pow((x * spacing) - centerX, 2) + 
            Math.pow((y * spacing) - centerY, 2)
          );
          const maxDist = Math.sqrt(centerX * centerX + centerY * centerY);
          const normalizedDist = distFromCenter / maxDist;
          
          // Більша щільність ближче до центру та в випадкових зонах
          let shouldDraw = false;
          if (normalizedDist < 0.3 && rand < density * 1.5) {
            shouldDraw = true;
          } else if (normalizedDist < 0.6 && rand < density) {
            shouldDraw = true;
          } else if (rand < density * 0.5) {
            shouldDraw = true;
          }
          
          // Створюємо структуровані блоки
          if (shouldDraw) {
            // Деякі крапки в блоках
            const blockX = Math.floor(x / 5);
            const blockY = Math.floor(y / 5);
            const blockRand = (blockX * 7 + blockY * 11) % 100 / 100;
            
            if (blockRand < density * 1.2) {
              ctx.beginPath();
              ctx.arc(x * spacing, y * spacing, dotSize / 2, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }
      
      // Додаємо окремі випадкові крапки для більшої органічності
      const randomDots = Math.floor((canvas.width * canvas.height * density) / 5000);
      for (let i = 0; i < randomDots; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        ctx.beginPath();
        ctx.arc(x, y, dotSize / 2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    resize();
    window.addEventListener('resize', resize);
    
    return () => {
      window.removeEventListener('resize', resize);
    };
  }, [density, dotSize, color, opacity]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
}

