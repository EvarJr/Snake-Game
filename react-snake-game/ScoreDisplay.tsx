import React from 'react';

interface ScoreDisplayProps {
    score: number;
    highScore: number;
}

const ScoreDisplay: React.FC<ScoreDisplayProps> = ({ score, highScore }) => {
    return (
        <div className="flex justify-between w-full mb-2 text-xl px-2">
            <div>Score: <span className="font-bold text-green-400">{score}</span></div>
            <div>High Score: <span className="font-bold text-yellow-400">{highScore}</span></div>
        </div>
    );
};

export default ScoreDisplay;
