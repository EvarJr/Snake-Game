import React from 'react';

interface GameOverModalProps {
    score: number;
    highScore: number;
    onRestart: () => void;
}

const GameOverModal: React.FC<GameOverModalProps> = ({ score, highScore, onRestart }) => {
    return (
        <div className="absolute inset-0 bg-black bg-opacity-70 flex flex-col items-center justify-center text-center p-4" role="dialog" aria-modal="true" aria-labelledby="gameOverHeading">
            <div className="bg-gray-800 p-8 rounded-lg shadow-2xl border-2 border-gray-600 animate-fade-in-up">
                <h2 id="gameOverHeading" className="text-5xl font-bold text-red-500 mb-4">Game Over</h2>
                <p className="text-2xl mb-2">Your Score: <span className="font-bold text-green-400">{score}</span></p>
                <p className="text-xl mb-6">High Score: <span className="font-bold text-yellow-400">{highScore}</span></p>
                <button
                    onClick={onRestart}
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg text-xl transition-transform transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-400"
                    aria-label="Restart Game"
                >
                    Play Again
                </button>
            </div>
            <style>{`
                @keyframes fade-in-up {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fade-in-up {
                    animation: fade-in-up 0.5s ease-out forwards;
                }
            `}</style>
        </div>
    );
};

export default GameOverModal;
