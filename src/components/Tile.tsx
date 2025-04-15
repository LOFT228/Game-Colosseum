import React from 'react';



const images: Record<number, string> = {
    2: '/f2.svg',
    4: '/f4.svg',
    8: '/f8.svg',
    16: '/f16.svg',
    32: '/f32.svg',
    64: '/f64.svg',
    128: '/f128.svg',
    256: '/f256.svg',
    512: '/f512.svg',
    1024: '/f1024.svg',
    2048: '/f2048.svg',
};

interface TileProps {
  value: number;
}

export function Tile({ value }: TileProps) {
  const scale = value === 0 ? 'scale-0' : 'scale-100';
  
  return (
    <div 
      className={`
        w-16 h-16 
        flex items-center justify-center 
        font-bold text-xl 
        transform transition-all duration-500
        ${scale}
        animate-appear
        hover:scale-95
      `}
    >
      {value ? (
        <img 
          src={images[value]} 
          alt={`Tile ${value}`} 
          className="w-full h-full object-cover rounded-lg"
          draggable="false"
        />
      ) : null}
    </div>
  );
}