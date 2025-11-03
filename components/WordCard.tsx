import React from 'react';

interface WordCardProps {
  word: string;
  promptText: string;
}

const WordCard: React.FC<WordCardProps> = ({ word, promptText }) => {
  return (
    <div className="bg-gray-800 p-8 md:p-12 rounded-xl shadow-2xl border border-gray-700 w-full max-w-2xl mx-auto mb-8">
      <p className="text-gray-400 text-center mb-2 text-sm sm:text-base">{promptText}</p>
      <h2 className="text-3xl md:text-5xl font-bold text-center text-cyan-400 break-words">{word}</h2>
    </div>
  );
};

export default WordCard;
