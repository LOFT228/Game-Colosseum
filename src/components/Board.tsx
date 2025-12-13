import React from 'react';
import { Tile } from './Tile';

interface BoardProps {
  board: number[][];
}

export function Board({ board }: BoardProps) {
  return (
    <div 
      className="grid grid-cols-4 gap-3 p-3 rounded-lg transform transition-all duration-200"
      style={{
        background: 'rgba(0, 0, 0, 0.4)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      {board.map((row, i) =>
        row.map((value, j) => (
          <Tile 
            key={`${i}-${j}`} 
            value={value}
          />
        ))
      )}
    </div>
  );
}