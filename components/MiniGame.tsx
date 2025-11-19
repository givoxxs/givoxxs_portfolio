import React, { useState, useEffect, useCallback } from 'react';
import { GAME_FACTS } from '../constants';
import { Rocket, Bot, AlertOctagon, Play, RotateCcw, Trophy, Info } from 'lucide-react';

const GRID_SIZE = 10;
const INITIAL_SPEED = 300;

interface Position {
  x: number;
  y: number;
}

const MiniGame: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [dronePos, setDronePos] = useState<Position>({ x: 0, y: 0 });
  const [targetPos, setTargetPos] = useState<Position>({ x: 5, y: 5 });
  const [obstacles, setObstacles] = useState<Position[]>([]);
  const [score, setScore] = useState(0);
  const [fact, setFact] = useState<string | null>(null);
  const [gameOver, setGameOver] = useState(false);

  const generateItem = useCallback((exclude: Position[]): Position => {
    let newPos: Position;
    do {
      newPos = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
    } while (exclude.some(p => p.x === newPos.x && p.y === newPos.y));
    return newPos;
  }, []);

  const startGame = () => {
    setIsPlaying(true);
    setGameOver(false);
    setScore(0);
    setDronePos({ x: 0, y: 0 });
    setTargetPos(generateItem([{ x: 0, y: 0 }]));
    setObstacles([]);
    setFact(null);
  };

  const moveDrone = useCallback((dx: number, dy: number) => {
    if (!isPlaying || gameOver) return;

    setDronePos(prev => {
      const newX = Math.min(Math.max(prev.x + dx, 0), GRID_SIZE - 1);
      const newY = Math.min(Math.max(prev.y + dy, 0), GRID_SIZE - 1);
      return { x: newX, y: newY };
    });
  }, [isPlaying, gameOver]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch(e.key) {
        case 'ArrowUp': moveDrone(0, -1); break;
        case 'ArrowDown': moveDrone(0, 1); break;
        case 'ArrowLeft': moveDrone(-1, 0); break;
        case 'ArrowRight': moveDrone(1, 0); break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [moveDrone]);

  // Collision Detection
  useEffect(() => {
    if (!isPlaying) return;

    // Hit Target
    if (dronePos.x === targetPos.x && dronePos.y === targetPos.y) {
      const newScore = score + 1;
      setScore(newScore);
      
      // Show fact
      setFact(GAME_FACTS[newScore % GAME_FACTS.length]);
      
      // Add obstacle
      setObstacles(prev => [...prev, generateItem([dronePos, targetPos, ...prev])]);
      
      // Move target
      setTargetPos(generateItem([dronePos, ...obstacles]));
    }

    // Hit Obstacle
    if (obstacles.some(obs => obs.x === dronePos.x && obs.y === dronePos.y)) {
      setGameOver(true);
      setIsPlaying(false);
    }
  }, [dronePos, targetPos, obstacles, score, isPlaying, generateItem]);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold font-sans text-scholar-ink flex items-center justify-center gap-3">
            <Bot className="text-energy-orange" />
            Drone Pilot Challenge
          </h2>
          <p className="text-gray-500 mt-2">
            Use <span className="font-bold px-2 py-0.5 bg-gray-100 rounded border border-gray-300 text-xs">Arrow Keys</span> to fly the drone. 
            Collect AI Chips to unlock facts about me. Avoid the bugs!
          </p>
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-start justify-center">
            {/* Game Board */}
            <div className="bg-gray-900 p-4 rounded-xl shadow-2xl mx-auto relative">
                <div 
                    className="grid gap-1 bg-gray-800 p-1 rounded"
                    style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)` }}
                >
                    {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, idx) => {
                        const x = idx % GRID_SIZE;
                        const y = Math.floor(idx / GRID_SIZE);
                        const isDrone = x === dronePos.x && y === dronePos.y;
                        const isTarget = x === targetPos.x && y === targetPos.y;
                        const isObstacle = obstacles.some(obs => obs.x === x && obs.y === y);

                        return (
                            <div key={idx} className="w-8 h-8 sm:w-10 sm:h-10 bg-gray-700/50 rounded-sm flex items-center justify-center relative">
                                {isDrone && <Rocket className="text-white w-6 h-6 animate-pulse" />}
                                {isTarget && <Bot className="text-energy-orange w-5 h-5" />}
                                {isObstacle && <AlertOctagon className="text-red-500 w-5 h-5" />}
                            </div>
                        );
                    })}
                </div>

                {/* Overlay for Start/Game Over */}
                {(!isPlaying) && (
                    <div className="absolute inset-0 bg-black/70 backdrop-blur-sm rounded-xl flex flex-col items-center justify-center p-6 text-center">
                        {gameOver ? (
                            <>
                                <Trophy className="text-yellow-400 w-12 h-12 mb-2" />
                                <h3 className="text-2xl font-bold text-white mb-1">Game Over!</h3>
                                <p className="text-gray-300 mb-4">Final Score: {score}</p>
                                <button onClick={startGame} className="flex items-center gap-2 px-6 py-3 bg-energy-orange hover:bg-orange-600 text-white rounded-full font-bold transition-colors">
                                    <RotateCcw size={18} /> Try Again
                                </button>
                            </>
                        ) : (
                            <>
                                <Rocket className="text-tech-blue w-12 h-12 mb-2" />
                                <h3 className="text-2xl font-bold text-white mb-1">Ready to Fly?</h3>
                                <button onClick={startGame} className="flex items-center gap-2 px-6 py-3 bg-tech-blue hover:bg-blue-600 text-white rounded-full font-bold transition-colors mt-4">
                                    <Play size={18} /> Start Mission
                                </button>
                            </>
                        )}
                    </div>
                )}
            </div>

            {/* HUD / Scoreboard */}
            <div className="w-full md:w-64 space-y-4">
                <div className="bg-scholar-paper p-6 rounded-xl border border-gray-200 shadow-sm">
                    <h4 className="text-sm font-bold uppercase text-gray-400 tracking-wider mb-2">Mission Status</h4>
                    <div className="text-4xl font-bold text-scholar-ink mb-1">{score} <span className="text-lg text-gray-400 font-normal">Chips</span></div>
                    <div className="text-xs text-gray-500">
                        Obstacles detected: {obstacles.length}
                    </div>
                </div>

                {/* Mobile Controls (Visual only mostly, but clickable) */}
                <div className="md:hidden grid grid-cols-3 gap-2 max-w-[150px] mx-auto pt-4">
                    <div className="col-start-2"><button onClick={() => moveDrone(0,-1)} className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center active:bg-gray-300">⬆️</button></div>
                    <div className="col-start-1 row-start-2"><button onClick={() => moveDrone(-1,0)} className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center active:bg-gray-300">⬅️</button></div>
                    <div className="col-start-2 row-start-2"><button onClick={() => moveDrone(0,1)} className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center active:bg-gray-300">⬇️</button></div>
                    <div className="col-start-3 row-start-2"><button onClick={() => moveDrone(1,0)} className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center active:bg-gray-300">➡️</button></div>
                </div>

                {/* Dynamic Fact Box */}
                <div className={`bg-blue-50 p-4 rounded-xl border border-blue-100 transition-all duration-500 ${fact ? 'opacity-100 translate-y-0' : 'opacity-50 translate-y-4'}`}>
                    <div className="flex items-start gap-2 mb-2">
                        <Info className="text-tech-blue w-4 h-4 mt-1 flex-shrink-0" />
                        <h5 className="font-bold text-tech-blue text-sm">Pilot Log</h5>
                    </div>
                    <p className="text-gray-700 text-sm italic leading-relaxed">
                        {fact || "Collect chips to decrypt pilot data..."}
                    </p>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
};

export default MiniGame;