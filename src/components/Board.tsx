import React from 'react';
import { Tile } from './Tile';

interface BoardProps {
  board: number[][];
}

export function Board({ board }: BoardProps) {
  return (
    <div className="grid grid-cols-4 gap-3 bg-[#1C1D26] p-3 rounded-lg transform transition-all duration-200 hover:shadow-lg">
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