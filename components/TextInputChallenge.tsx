import React, { useState, FormEvent, useEffect } from 'react';

interface TextInputChallengeProps {
  correctAnswer: string;
  onSubmit: (answer: string) => void;
  feedback: (string | null)[] | null;
  disabled: boolean;
}

const TextInputChallenge: React.FC<TextInputChallengeProps> = ({ correctAnswer, onSubmit, feedback, disabled }) => {
  const [inputValue, setInputValue] = useState('');

  useEffect(() => {
    // Reset input when the word changes
    setInputValue('');
  }, [correctAnswer]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && !disabled) {
      onSubmit(inputValue);
    }
  };

  const answerLength = correctAnswer.length;
  const displayChars = feedback || Array(answerLength).fill(null);

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="flex flex-col items-center gap-4">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          disabled={disabled}
          maxLength={answerLength}
          autoFocus
          autoComplete="off"
          autoCorrect="off"
          spellCheck="false"
          className="w-full text-center bg-gray-700 text-white font-semibold text-2xl py-3 px-4 rounded-lg border-2 border-gray-600 focus:border-cyan-500 focus:ring-cyan-500 focus:outline-none transition disabled:opacity-50"
        />
        <button
          type="submit"
          disabled={disabled || !inputValue.trim()}
          className="w-full bg-cyan-600 text-white font-bold py-3 px-4 rounded-lg text-lg hover:bg-cyan-700 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400 disabled:bg-gray-500 disabled:cursor-not-allowed"
        >
          Submit
        </button>
      </form>
      <div className="mt-6 flex justify-center items-center gap-2" aria-label="Word length hint">
        {displayChars.map((char, index) => (
          <div
            key={index}
            className="flex items-center justify-center w-10 h-12 sm:w-12 sm:h-14 bg-gray-800 border-b-2 border-gray-600 rounded-md"
          >
            <span className={`text-2xl sm:text-3xl font-bold ${char ? 'text-green-400' : 'text-gray-500'}`}>
              {char || '_'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TextInputChallenge;