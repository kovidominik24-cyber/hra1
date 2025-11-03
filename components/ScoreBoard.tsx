import React from 'react';
import type { GameLevel } from '../types';

interface ScoreBoardProps {
  score: number;
  level: GameLevel;
  targetScore: number;
}

const ScoreBoard: React.FC<ScoreBoardProps> = ({ score, level, targetScore }) => {
  return (
    <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-sm p-3 sm:p-4 rounded-lg shadow-lg text-white w-32 text-center">
      <h2 className="text-sm sm:text-lg font-bold">Level {level}</h2>
      <p className="text-sm sm:text-base text-gray-300">Score</p>
      <p className="text-xl sm:text-2xl font-mono">{score} / {targetScore}</p>
    </div>
  );
};

export default ScoreBoard;