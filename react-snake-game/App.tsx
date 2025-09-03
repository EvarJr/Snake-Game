import React, { useState, useEffect, useCallback } from 'react';
import { GameState, Direction, Coordinates } from './types';
import { BOARD_SIZE, INITIAL_SNAKE, GAME_SPEED_MS, POINTS_PER_FOOD } from './constants';
import GameBoard from './GameBoard';
import ScoreDisplay from './ScoreDisplay';
import GameOverModal from './GameOverModal';
import { useInterval } from './hooks';

const App: React.FC = () => {
    const [gameState, setGameState] = useState<GameState>(GameState.READY);
    const [snake, setSnake] = useState<Coordinates[]>(INITIAL_SNAKE);
    const [food, setFood] = useState<Coordinates>({ x: -1, y: -1 });
    const [direction, setDirection] = useState<Direction>(Direction.RIGHT);
    const [score, setScore] = useState<number>(0);
    const [highScore, setHighScore] = useState<number>(() => {
        const savedScore = localStorage.getItem('snakeHighScore');
        return savedScore ? parseInt(savedScore, 10) : 0;
    });

    const generateFood = useCallback((currentSnake: Coordinates[]) => {
        let newFoodPosition: Coordinates;
        do {
            newFoodPosition = {
                x: Math.floor(Math.random() * BOARD_SIZE),
                y: Math.floor(Math.random() * BOARD_SIZE),
            };
        } while (currentSnake.some(segment => segment.x === newFoodPosition.x && segment.y === newFoodPosition.y));
        setFood(newFoodPosition);
    }, []);
    
    useEffect(() => {
        generateFood(INITIAL_SNAKE);
    }, [generateFood]);

    const resetGame = useCallback(() => {
        setGameState(GameState.READY);
        setSnake(INITIAL_SNAKE);
        generateFood(INITIAL_SNAKE);
        setDirection(Direction.RIGHT);
        setScore(0);
    }, [generateFood]);

    const handleKeyDown = useCallback((event: KeyboardEvent) => {
        if (gameState === GameState.GAME_OVER) return;

        if (gameState === GameState.READY) {
            setGameState(GameState.RUNNING);
        }

        const key = event.key;
        switch (key) {
            case 'ArrowUp':
            case 'w':
                if (direction !== Direction.DOWN) setDirection(Direction.UP);
                break;
            case 'ArrowDown':
            case 's':
                if (direction !== Direction.UP) setDirection(Direction.DOWN);
                break;
            case 'ArrowLeft':
            case 'a':
                if (direction !== Direction.RIGHT) setDirection(Direction.LEFT);
                break;
            case 'ArrowRight':
            case 'd':
                if (direction !== Direction.LEFT) setDirection(Direction.RIGHT);
                break;
        }
    }, [direction, gameState]);

    useEffect(() => {
        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [handleKeyDown]);

    const gameLoop = useCallback(() => {
        if (gameState !== GameState.RUNNING) return;

        const newSnake = [...snake];
        const head = { ...newSnake[0] };

        switch (direction) {
            case Direction.UP:
                head.y -= 1;
                break;
            case Direction.DOWN:
                head.y += 1;
                break;
            case Direction.LEFT:
                head.x -= 1;
                break;
            case Direction.RIGHT:
                head.x += 1;
                break;
        }

        if (head.x < 0 || head.x >= BOARD_SIZE || head.y < 0 || head.y >= BOARD_SIZE ||
            newSnake.some(segment => segment.x === head.x && segment.y === head.y)) {
            setGameState(GameState.GAME_OVER);
            return;
        }

        newSnake.unshift(head);

        if (head.x === food.x && head.y === food.y) {
            setScore(prevScore => prevScore + POINTS_PER_FOOD);
            generateFood(newSnake);
        } else {
            newSnake.pop();
        }

        setSnake(newSnake);
    }, [snake, direction, food, gameState, generateFood]);

    useInterval(gameLoop, gameState === GameState.RUNNING ? GAME_SPEED_MS : null);

    useEffect(() => {
        if (score > highScore) {
            setHighScore(score);
            localStorage.setItem('snakeHighScore', score.toString());
        }
    }, [score, highScore]);

    return (
        <main className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white font-mono p-4" aria-label="Snake game application">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-wider text-green-400">SNAKE</h1>
            <div className="w-full max-w-[min(90vw,600px)] bg-gray-800 p-2 rounded-lg border-2 border-gray-700 shadow-2xl">
                <ScoreDisplay score={score} highScore={highScore} />
                <GameBoard snake={snake} food={food} />
            </div>
            {gameState === GameState.READY && (
                <div className="mt-8 text-lg text-center" aria-live="polite">
                    <p className="animate-pulse">Press Arrow Keys or WASD to Start</p>
                    <p className="text-sm mt-2 text-gray-400">Eat the red dots to grow!</p>
                </div>
            )}
            {gameState === GameState.GAME_OVER && (
                <GameOverModal score={score} highScore={highScore} onRestart={resetGame} />
            )}
        </main>
    );
};

export default App;
