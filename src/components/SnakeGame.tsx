import React, { useEffect, useState, useCallback, useRef } from 'react';

// Grid Configuration
const GRID_SIZE = 20;
const INITIAL_SNAKE = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION = { x: 0, y: 0 };
const TICK_RATE = 150; // ms

// Helper to get a random position
const getRandomPosition = () => {
  return {
    x: Math.floor(Math.random() * GRID_SIZE),
    y: Math.floor(Math.random() * GRID_SIZE),
  };
};

export function SnakeGame() {
  const [snake, setSnake] = useState<{ x: number; y: number }[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<{ x: number; y: number }>(INITIAL_DIRECTION);
  const [food, setFood] = useState<{ x: number; y: number }>(getRandomPosition());
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(true);
  
  // Create a ref for direction to avoid dependency cycles in useEffect
  const directionRef = useRef(direction);
  directionRef.current = direction;

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setFood(getRandomPosition());
    setGameOver(false);
    setScore(0);
    setIsPaused(true);
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    const currentDir = directionRef.current;
    
    // Prevent default scrolling for arrow keys
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
      e.preventDefault();
    }

    if (gameOver && e.key === "Enter") {
      resetGame();
      return;
    }

    if (e.key === " " || e.key === "Escape") {
      setIsPaused((p) => !p);
      return;
    }

    if (gameOver || isPaused) {
      if (currentDir.x === 0 && currentDir.y === 0 && !gameOver) {
        // Start game on first movement key
        setIsPaused(false);
      } else if (isPaused) {
        return;
      }
    }

    switch (e.key) {
      case 'ArrowUp':
      case 'w':
      case 'W':
        if (currentDir.y !== 1) setDirection({ x: 0, y: -1 });
        break;
      case 'ArrowDown':
      case 's':
      case 'S':
        if (currentDir.y !== -1) setDirection({ x: 0, y: 1 });
        break;
      case 'ArrowLeft':
      case 'a':
      case 'A':
        if (currentDir.x !== 1) setDirection({ x: -1, y: 0 });
        break;
      case 'ArrowRight':
      case 'd':
      case 'D':
        if (currentDir.x !== -1) setDirection({ x: 1, y: 0 });
        break;
    }
  }, [gameOver, isPaused]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (gameOver || isPaused || (direction.x === 0 && direction.y === 0)) return;

    const gameLoop = setInterval(() => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + direction.x,
          y: head.y + direction.y,
        };

        // Check Wall Collision
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        // Check Self Collision
        if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check Food Collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => s + 10);
          setFood(getRandomPosition());
          // Keep tail
        } else {
          newSnake.pop(); // Remove tail
        }

        return newSnake;
      });
    }, TICK_RATE);

    return () => clearInterval(gameLoop);
  }, [direction, food, gameOver, isPaused]);

  return (
    <div className="relative font-sans">
      {/* Score Header */}
      <div className="absolute -top-16 left-0 right-0 flex justify-between items-end px-2">
        <div>
          <p className="text-[10px] text-fuchsia-500 font-bold uppercase tracking-widest">Current Session</p>
          <h3 className="text-3xl font-mono font-black text-white leading-none">{score.toLocaleString("en-US")}</h3>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">High Score</p>
          <h3 className="text-xl font-mono font-bold text-slate-400 leading-none">{Math.max(score, 4820).toLocaleString("en-US")}</h3>
        </div>
      </div>

      {/* Snake Grid */}
      <div className="w-[480px] h-[400px] bg-slate-900/80 rounded-2xl border-2 border-white/10 p-4 shadow-2xl relative overflow-hidden flex flex-col justify-center">
        <div 
          className="grid gap-[2px] w-full h-full relative z-10"
          style={{
            gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${Math.floor(GRID_SIZE * 400 / 480)}, minmax(0, 1fr))`,
          }}
        >
          {Array.from({ length: GRID_SIZE * Math.floor(GRID_SIZE * 400 / 480) }).map((_, index) => {
            const x = index % GRID_SIZE;
            const y = Math.floor(index / GRID_SIZE);
            const isSnakeHead = snake[0].x === x && snake[0].y === y;
            const isSnakeBody = snake.some((s, i) => i !== 0 && s.x === x && s.y === y);
            const isFood = food.x === x && food.y === y;

            return (
              <div
                key={index}
                className={`w-full h-full rounded-sm transition-all duration-75
                  ${isSnakeHead ? 'bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.5)] z-10' : ''}
                  ${isSnakeBody ? 'bg-cyan-400/60' : ''}
                  ${isFood ? 'bg-fuchsia-500 rounded-full shadow-[0_0_15px_rgba(217,70,239,0.8)] animate-pulse' : ''}
                `}
              />
            );
          })}
        </div>

        {/* Grid Background Overlay */}
        <div 
          className="absolute inset-0 grid pointer-events-none opacity-10"
          style={{
            gridTemplateColumns: `repeat(${GRID_SIZE}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${Math.floor(GRID_SIZE * 400 / 480)}, minmax(0, 1fr))`,
          }}
        >
          {Array.from({ length: GRID_SIZE * Math.floor(GRID_SIZE * 400 / 480) }).map((_, index) => (
             <div key={index} className="border-r border-b border-white/50 w-full h-full shadow-inner" />
          ))}
        </div>

        {gameOver && (
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm flex flex-col items-center justify-center z-20">
            <h2 className="text-4xl text-fuchsia-500 font-bold uppercase tracking-widest mb-4 saturate-200">
              GAME OVER
            </h2>
            <p className="text-cyan-400 font-mono mb-8">Score: {score}</p>
            <button
              onClick={resetGame}
              className="px-6 py-2 border border-cyan-500 text-cyan-400 hover:bg-cyan-500 hover:text-slate-950 transition-all uppercase text-xs font-bold"
            >
              Play Again (Enter)
            </button>
          </div>
        )}

        {isPaused && !gameOver && (snake.length > 1 || direction.x !== 0 || direction.y !== 0) && (
          <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-md flex flex-col items-center justify-center z-20">
            <h2 className="text-3xl text-white font-bold uppercase tracking-widest animate-pulse">
              PAUSED
            </h2>
            <p className="text-slate-400 font-mono mt-4 text-xs tracking-wider">SPACE to RESUME</p>
          </div>
        )}

        {isPaused && !gameOver && snake.length === 1 && direction.x === 0 && direction.y === 0 && (
          <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-md flex flex-col items-center justify-center z-20">
            <h2 className="text-xl text-white font-bold uppercase tracking-widest mb-2 text-center">
              READY TO PLAY
            </h2>
            <p className="text-slate-400 font-mono text-xs tracking-wider animate-pulse">Press any direction arrow to start</p>
          </div>
        )}
      </div>

      {/* Controls Legend */}
      <div className="mt-8 flex space-x-6 justify-center">
        <div className="flex items-center space-x-2">
          <span className="px-2 py-1 bg-slate-800 border border-white/10 rounded text-xs font-mono text-slate-100">W/A/S/D</span>
          <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">Navigate</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="px-2 py-1 bg-slate-800 border border-white/10 rounded text-xs font-mono text-slate-100">SPACE</span>
          <span className="text-[10px] text-slate-500 uppercase font-bold tracking-tighter">Pause Game</span>
        </div>
      </div>
    </div>
  );
}
