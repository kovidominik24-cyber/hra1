import React from 'react';

interface OptionsGridProps {
  options: string[];
  onOptionClick: (option: string) => void;
  disabled: boolean;
}

const OptionsGrid: React.FC<OptionsGridProps> = ({ options, onOptionClick, disabled }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 w-full max-w-2xl mx-auto">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onOptionClick(option)}
          disabled={disabled}
          className="bg-gray-700 text-white font-semibold py-3 sm:py-4 px-2 rounded-lg text-base sm:text-lg shadow-md transition-transform transform hover:scale-105 hover:bg-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-75 disabled:opacity-50 disabled:transform-none disabled:hover:bg-gray-700 disabled:cursor-not-allowed"
        >
          {option}
        </button>
      ))}
    </div>
  );
};

export default OptionsGrid;
