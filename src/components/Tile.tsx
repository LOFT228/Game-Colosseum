import React from 'react';

interface TileProps {
  value: number;
}

// Color mapping for tiles
const getTileStyle = (value: number) => {
  const colors: Record<number, { bg: string; text: string }> = {
    2: { bg: 'rgba(255, 255, 255, 0.1)', text: '#ffffff' },
    4: { bg: 'rgba(255, 255, 255, 0.15)', text: '#ffffff' },
    8: { bg: 'rgba(248, 168, 135, 0.2)', text: '#F8A887' },
    16: { bg: 'rgba(248, 168, 135, 0.3)', text: '#F8A887' },
    32: { bg: 'rgba(248, 168, 135, 0.4)', text: '#ffffff' },
    64: { bg: 'rgba(248, 168, 135, 0.5)', text: '#ffffff' },
    128: { bg: 'rgba(248, 168, 135, 0.6)', text: '#ffffff' },
    256: { bg: 'rgba(248, 168, 135, 0.7)', text: '#ffffff' },
    512: { bg: 'rgba(248, 168, 135, 0.8)', text: '#ffffff' },
    1024: { bg: 'rgba(248, 168, 135, 0.9)', text: '#ffffff' },
    2048: { bg: 'rgba(248, 168, 135, 1)', text: '#000000' },
  };

  return colors[value] || { bg: 'rgba(0, 0, 0, 0.3)', text: '#ffffff' };
};

export function Tile({ value }: TileProps) {
  const scale = value === 0 ? 'scale-0' : 'scale-100';
  const style = value > 0 ? getTileStyle(value) : { bg: 'rgba(0, 0, 0, 0.2)', text: '#ffffff' };
  
  return (
    <div 
      className={`
        w-16 h-16 
        flex items-center justify-center 
        font-bold text-xl 
        transform transition-all duration-300
        ${scale}
        rounded-lg
      `}
      style={{
        background: style.bg,
        color: style.text,
        border: value > 0 ? '1px solid rgba(255, 255, 255, 0.1)' : 'none',
      }}
    >
      {value > 0 ? value : ''}
    </div>
  );
}