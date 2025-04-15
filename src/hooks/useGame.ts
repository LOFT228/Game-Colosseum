import { useState, useCallback, useEffect } from 'react';

type Direction = 'up' | 'down' | 'left' | 'right';

const GRID_SIZE = 4;

export function useGame() {
  const [board, setBoard] = useState<number[][]>(() => {
    // Try to load saved board state from localStorage
    const savedBoard = localStorage.getItem('2048-board');
    if (savedBoard) {
      try {
        return JSON.parse(savedBoard);
      } catch (e) {
        console.error('Failed to parse saved board');
        return initializeBoard();
      }
    }
    return initializeBoard();
  });
  
  const [score, setScore] = useState(() => {
    // Try to load saved score from localStorage
    const savedScore = localStorage.getItem('2048-score');
    return savedScore ? parseInt(savedScore, 10) : 0;
  });
  
  const [bestScore, setBestScore] = useState(() => {
    const saved = localStorage.getItem('2048-best-score');
    return saved ? parseInt(saved, 10) : 0;
  });
  
  const [isGameOver, setIsGameOver] = useState(() => {
    const savedGameOver = localStorage.getItem('2048-game-over');
    return savedGameOver === 'true';
  });

  // Save game state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('2048-board', JSON.stringify(board));
    localStorage.setItem('2048-score', score.toString());
    localStorage.setItem('2048-game-over', isGameOver.toString());
  }, [board, score, isGameOver]);

  useEffect(() => {
    if (score > bestScore) {
      setBestScore(score);
      localStorage.setItem('2048-best-score', score.toString());
    }
  }, [score, bestScore]);

  const addNewTile = useCallback((currentBoard: number[][]) => {
    const emptyCells: [number, number][] = [];
    
    for (let i = 0; i < GRID_SIZE; i++) {
      for (let j = 0; j < GRID_SIZE; j++) {
        if (currentBoard[i][j] === 0) {
          emptyCells.push([i, j]);
        }
      }
    }

    if (emptyCells.length === 0) return currentBoard;

    const [newRow, newCol] = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    const newValue = Math.random() < 0.9 ? 2 : 4;
    
    const newBoard = currentBoard.map(row => [...row]);
    newBoard[newRow][newCol] = newValue;
    
    return newBoard;
  }, []);

  const checkGameOver = useCallback((currentBoard: number[][]) => {
    // Check for empty cells
    for (let i = 0; i < GRID_SIZE; i++) {
      for (let j = 0; j < GRID_SIZE; j++) {
        if (currentBoard[i][j] === 0) return false;
      }
    }

    // Check for possible merges
    for (let i = 0; i < GRID_SIZE; i++) {
      for (let j = 0; j < GRID_SIZE; j++) {
        const current = currentBoard[i][j];
        if (
          (i < GRID_SIZE - 1 && current === currentBoard[i + 1][j]) ||
          (j < GRID_SIZE - 1 && current === currentBoard[i][j + 1])
        ) {
          return false;
        }
      }
    }

    return true;
  }, []);

  const move = useCallback((direction: Direction) => {
    if (isGameOver) return;

    let newBoard = board.map(row => [...row]);
    let hasChanged = false;
    let newScore = score;

    const rotate = (board: number[][]): number[][] => {
      const N = board.length;
      const rotated = Array(N).fill(0).map(() => Array(N).fill(0));
      
      for (let i = 0; i < N; i++) {
        for (let j = 0; j < N; j++) {
          rotated[j][N - 1 - i] = board[i][j];
        }
      }
      
      return rotated;
    };

    // Normalize the board so we can always process left-to-right
    if (direction === 'up') {
      newBoard = rotate(rotate(rotate(newBoard)));
    } else if (direction === 'right') {
      newBoard = rotate(rotate(newBoard));
    } else if (direction === 'down') {
      newBoard = rotate(newBoard);
    }

    // Process each row
    for (let i = 0; i < GRID_SIZE; i++) {
      let row = newBoard[i];
      let newRow = row.filter(cell => cell !== 0);
      
      // Merge tiles
      for (let j = 0; j < newRow.length - 1; j++) {
        if (newRow[j] === newRow[j + 1]) {
          newRow[j] *= 2;
          newScore += newRow[j];
          newRow.splice(j + 1, 1);
          hasChanged = true;
        }
      }
      
      // Pad with zeros
      while (newRow.length < GRID_SIZE) {
        newRow.push(0);
      }
      
      if (newRow.join(',') !== row.join(',')) {
        hasChanged = true;
      }
      
      newBoard[i] = newRow;
    }

    // Rotate back
    if (direction === 'up') {
      newBoard = rotate(newBoard);
    } else if (direction === 'right') {
      newBoard = rotate(rotate(newBoard));
    } else if (direction === 'down') {
      newBoard = rotate(rotate(rotate(newBoard)));
    }

    if (hasChanged) {
      newBoard = addNewTile(newBoard);
      setBoard(newBoard);
      setScore(newScore);
      
      if (checkGameOver(newBoard)) {
        setIsGameOver(true);
      }
    }
  }, [board, score, isGameOver, addNewTile, checkGameOver]);

  const resetGame = useCallback(() => {
    const newBoard = initializeBoard();
    setBoard(newBoard);
    setScore(0);
    setIsGameOver(false);
    
    // Update localStorage
    localStorage.setItem('2048-board', JSON.stringify(newBoard));
    localStorage.setItem('2048-score', '0');
    localStorage.setItem('2048-game-over', 'false');
  }, []);

  const submitScore = async (walletAddress: string, score: number) => {
    try {
      console.log(`Submitting score: ${score} for wallet ${walletAddress}`);
      const response = await fetch('http://localhost:5000/api/leaderboard', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          walletAddress, 
          score,
          game: '2048' // Ідентифікатор гри
        }),
      });
      
      if (!response.ok) {
        throw new Error(`Failed to submit score: ${response.status} ${response.statusText}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error submitting score:', error);
    }
  };

  return {
    board,
    score,
    bestScore,
    isGameOver,
    move,
    resetGame,
    submitScore
  };
}

function initializeBoard(): number[][] {
  const board = Array(GRID_SIZE).fill(0).map(() => Array(GRID_SIZE).fill(0));
  
  // Add two initial tiles
  let newBoard = addNewTile(board);
  newBoard = addNewTile(newBoard);
  
  return newBoard;
}

function addNewTile(board: number[][]): number[][] {
  const emptyCells: [number, number][] = [];
  
  for (let i = 0; i < GRID_SIZE; i++) {
    for (let j = 0; j < GRID_SIZE; j++) {
      if (board[i][j] === 0) {
        emptyCells.push([i, j]);
      }
    }
  }

  if (emptyCells.length === 0) return board;

  const [newRow, newCol] = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  const newValue = Math.random() < 0.9 ? 2 : 4;
  
  const newBoard = board.map(row => [...row]);
  newBoard[newRow][newCol] = newValue;
  
  return newBoard;
}