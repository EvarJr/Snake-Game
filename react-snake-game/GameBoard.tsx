import React from 'react';
import { Coordinates } from './types';
import { BOARD_SIZE } from './constants';

interface GameBoardProps {
    snake: Coordinates[];
    food: Coordinates;
}

const GameBoard: React.FC<GameBoardProps> = ({ snake, food }) => {
    const cells = [];
    for (let y = 0; y < BOARD_SIZE; y++) {
        for (let x = 0; x < BOARD_SIZE; x++) {
            const isSnake = snake.some(segment => segment.x === x && segment.y === y);
            const isSnakeHead = snake.length > 0 && snake[0].x === x && snake[0].y === y;
            const isFood = food.x === x && food.y === y;

            let className = 'w-full h-full';
            if (isSnakeHead) {
                className += ' bg-green-400 rounded-sm';
            } else if (isSnake) {
                className += ' bg-green-600 rounded-sm';
            } else if (isFood) {
                className += ' bg-red-500 rounded-full animate-pulse';
            }

            cells.push(
                <div 
                    key={`${x}-${y}`} 
                    className={className} 
                    role="gridcell"
                    aria-label={isSnake ? "Snake part" : isFood ? "Food" : "Empty cell"}
                ></div>
            );
        }
    }

    return (
        <div
            className="grid bg-gray-900 border-4 border-gray-700 shadow-inner"
            style={{
                display: 'grid',
                gridTemplateColumns: `repeat(${BOARD_SIZE}, 1fr)`,
                gridTemplateRows: `repeat(${BOARD_SIZE}, 1fr)`,
                aspectRatio: '1 / 1',
            }}
            role="grid"
            aria-label="Game Board"
        >
            {cells}
        </div>
    );
};

export default GameBoard;
