import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { VOCABULARY, RIDDLES, LEVEL_TARGETS, WIN_SCORE, SINGLE_LEVEL_TARGETS, FEEDBACK_CONTENT } from './constants';
import type { VocabularyItem, RiddleItem, GameLevel } from './types';
import ScoreBoard from './components/ScoreBoard';
import WordCard from './components/WordCard';
import OptionsGrid from './components/OptionsGrid';
import FeedbackModal from './components/FeedbackModal';
import TextInputChallenge from './components/TextInputChallenge';

type AttemptState = 'first' | 'second';
type ModalType = 'none' | 'first_wrong' | 'second_wrong' | 'game_over' | 'level_up';

const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

const LevelSelectionScreen: React.FC<{ onStart: (mode: 'full' | GameLevel) => void }> = ({ onStart }) => {
    const buttonStyle = "bg-gray-800 border border-gray-700 p-6 rounded-xl text-left transition-transform transform hover:scale-105 hover:bg-cyan-900/50 focus:outline-none focus:ring-2 focus:ring-cyan-400 w-full";
    return (
        <main className="bg-gray-900 text-white min-h-screen flex flex-col items-center justify-center p-4">
            <h1 className="text-4xl sm:text-5xl font-bold mb-2 text-cyan-400">Vocab Trainer</h1>
            <p className="text-lg text-gray-400 mb-10">CZ-EN</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
                <button onClick={() => onStart(1)} className={buttonStyle}>
                    <h2 className="text-xl sm:text-2xl font-bold mb-1">Level 1: Vocabulary</h2>
                    <p className="text-gray-400">Translate the English word into Czech.</p>
                </button>
                <button onClick={() => onStart(2)} className={buttonStyle}>
                    <h2 className="text-xl sm:text-2xl font-bold mb-1">Level 2: Riddles</h2>
                    <p className="text-gray-400">Guess the correct answer to the riddle.</p>
                </button>
                <button onClick={() => onStart(3)} className={buttonStyle}>
                    <h2 className="text-xl sm:text-2xl font-bold mb-1">Level 3: Translation</h2>
                    <p className="text-gray-400">Write the English translation of the Czech word.</p>
                </button>
                <button onClick={() => onStart('full')} className={buttonStyle}>
                    <h2 className="text-xl sm:text-2xl font-bold mb-1">Full Game</h2>
                    <p className="text-gray-400">Play all levels sequentially.</p>
                </button>
            </div>
        </main>
    );
}

export default function App() {
  const [gameState, setGameState] = useState<'menu' | 'playing'>('menu');
  const [gameMode, setGameMode] = useState<'full' | 'level'>('full');

  const [score, setScore] = useState<number>(0);
  const [level, setLevel] = useState<GameLevel>(1);
  
  const [shuffledVocab, setShuffledVocab] = useState<VocabularyItem[]>([]);
  const [shuffledRiddles, setShuffledRiddles] = useState<RiddleItem[]>([]);
  const [vocabIndex, setVocabIndex] = useState(0);
  const [riddleIndex, setRiddleIndex] = useState(0);
  
  const [currentOptions, setCurrentOptions] = useState<string[]>([]);
  const [attemptState, setAttemptState] = useState<AttemptState>('first');
  const [modalType, setModalType] = useState<ModalType>('none');
  const [level3Feedback, setLevel3Feedback] = useState<(string | null)[] | null>(null);

  useEffect(() => {
    // When we run out of words, reshuffle the deck and start over.
    // This prevents repeats until the entire list has been seen.
    if (shuffledVocab.length > 0 && vocabIndex >= shuffledVocab.length) {
      setShuffledVocab(shuffleArray(VOCABULARY));
      setVocabIndex(0);
    }
  }, [vocabIndex, shuffledVocab]);

  useEffect(() => {
    // Same for riddles
    if (shuffledRiddles.length > 0 && riddleIndex >= shuffledRiddles.length) {
      setShuffledRiddles(shuffleArray(RIDDLES));
      setRiddleIndex(0);
    }
  }, [riddleIndex, shuffledRiddles]);

  const currentQuestion = useMemo(() => {
    if (!shuffledVocab.length || !shuffledRiddles.length) return null;
    if (level === 1 || level === 3) {
      if (vocabIndex >= shuffledVocab.length) return null;
      return shuffledVocab[vocabIndex];
    }
    if (level === 2) {
      if (riddleIndex >= shuffledRiddles.length) return null;
      return shuffledRiddles[riddleIndex];
    }
    return null;
  }, [level, shuffledVocab, shuffledRiddles, vocabIndex, riddleIndex]);

  useEffect(() => {
    if (!currentQuestion) {
      setCurrentOptions([]);
      return;
    }

    // Reset state for the new question
    setAttemptState('first');
    setLevel3Feedback(null);

    if (level === 1) {
        const word = currentQuestion as VocabularyItem;
        const distractors = VOCABULARY.filter(item => item.cz !== word.cz).map(item => item.cz);
        const options = shuffleArray([word.cz, ...shuffleArray(distractors).slice(0, 5)]);
        setCurrentOptions(options);
    } else if (level === 2) {
        const riddle = currentQuestion as RiddleItem;
        setCurrentOptions(shuffleArray(riddle.options));
    }
  }, [currentQuestion, level]);


  const handleStartGame = useCallback((mode: 'full' | GameLevel) => {
    setShuffledVocab(shuffleArray(VOCABULARY));
    setShuffledRiddles(shuffleArray(RIDDLES));
    setScore(0);
    setModalType('none');
    setVocabIndex(0);
    setRiddleIndex(0);
    setAttemptState('first');
    setLevel3Feedback(null);

    if (mode === 'full') {
        setGameMode('full');
        setLevel(1);
    } else {
        setGameMode('level');
        setLevel(mode);
    }

    setGameState('playing');
  }, []);

  const goToNextQuestion = useCallback(() => {
    setModalType('none');
    if (level === 1 || level === 3) {
        setVocabIndex(prev => prev + 1);
    } else if (level === 2) {
        setRiddleIndex(prev => prev + 1);
    }
  }, [level]);

  const handleScoreUpdate = useCallback((newScore: number) => {
    setScore(newScore);
    const target = gameMode === 'full' ? WIN_SCORE : SINGLE_LEVEL_TARGETS[level];

    if (newScore >= target) {
      setModalType('game_over');
      return;
    } 
    
    if (gameMode === 'full') {
      if (level === 1 && newScore >= LEVEL_TARGETS[1]) {
        setLevel(2);
        setModalType('level_up');
        return;
      } else if (level === 2 && newScore >= LEVEL_TARGETS[2]) {
        setLevel(3);
        setModalType('level_up');
        return;
      }
    }
    
    goToNextQuestion();
  }, [gameMode, level, goToNextQuestion]);

  const handleOptionClick = useCallback((selectedOption: string) => {
    if (modalType !== 'none' || !currentQuestion) return;
    
    const correctAnswer = level === 1 ? (currentQuestion as VocabularyItem).cz : (currentQuestion as RiddleItem).answer;
    const isCorrect = selectedOption === correctAnswer;

    if (isCorrect) {
      handleScoreUpdate(score + 1);
    } else {
      if (attemptState === 'first') {
        setAttemptState('second');
        setModalType('first_wrong');
      } else {
        setScore(prev => Math.max(0, prev - 1));
        setModalType('second_wrong');
      }
    }
  }, [modalType, currentQuestion, level, score, attemptState, handleScoreUpdate]);
  
  const handleTextSubmit = useCallback((answer: string) => {
    if (modalType !== 'none' || !currentQuestion || level !== 3) return;
    
    const correctAnswer = (currentQuestion as VocabularyItem).en;
    const isCorrect = answer.trim().toLowerCase() === correctAnswer.toLowerCase();

    if (isCorrect) {
        handleScoreUpdate(score + 1);
    } else {
        if (attemptState === 'first') {
            setAttemptState('second');
            setModalType('first_wrong');
            const feedback = correctAnswer.split('').map((char, i) =>
              answer[i]?.toLowerCase() === char.toLowerCase() ? char : null
            );
            setLevel3Feedback(feedback);
        } else {
            setScore(prev => Math.max(0, prev - 1));
            setModalType('second_wrong');
        }
    }
  }, [modalType, currentQuestion, level, score, attemptState, handleScoreUpdate]);

  const handleReturnToMenu = () => {
    setGameState('menu');
  };

  const handleModalClose = useCallback(() => {
    if (modalType === 'first_wrong') {
      setModalType('none');
    } else if (modalType === 'second_wrong' || modalType === 'level_up') {
      setModalType('none');
      if (modalType !== 'level_up') {
        goToNextQuestion();
      }
    } else if (modalType === 'game_over') {
      handleReturnToMenu();
    }
  }, [modalType, goToNextQuestion]);

  if (gameState === 'menu') {
      return <LevelSelectionScreen onStart={handleStartGame} />;
  }

  if (!currentQuestion) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-900 text-white">
        <p className="text-2xl">Loading game...</p>
      </div>
    );
  }
  
  const modalInfo = modalType !== 'none' ? FEEDBACK_CONTENT[modalType] : null;
  const getCorrectAnswerForModal = () => {
    if (level === 1) return (currentQuestion as VocabularyItem).cz;
    if (level === 2) return (currentQuestion as RiddleItem).answer;
    if (level === 3) return (currentQuestion as VocabularyItem).en;
    return '';
  }

  const renderLevelContent = () => {
    switch (level) {
      case 1:
        return (
            <>
                <WordCard word={(currentQuestion as VocabularyItem).en} promptText="English word:" />
                <OptionsGrid options={currentOptions} onOptionClick={handleOptionClick} disabled={modalType !== 'none'} />
            </>
        );
      case 2:
        return (
            <>
                <WordCard word={(currentQuestion as RiddleItem).riddle} promptText="Riddle:" />
                <OptionsGrid options={currentOptions} onOptionClick={handleOptionClick} disabled={modalType !== 'none'} />
            </>
        );
      case 3:
        return (
            <>
                <WordCard word={(currentQuestion as VocabularyItem).cz} promptText="Czech word:" />
                <TextInputChallenge 
                    correctAnswer={(currentQuestion as VocabularyItem).en}
                    onSubmit={handleTextSubmit}
                    feedback={level3Feedback}
                    disabled={modalType !== 'none'}
                />
            </>
        );
      default:
        return null;
    }
  }
  
  const targetScore = gameMode === 'full' ? WIN_SCORE : SINGLE_LEVEL_TARGETS[level];

  return (
    <main className="bg-gray-900 text-white min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 relative">
      <button 
        onClick={handleReturnToMenu}
        aria-label="Return to main menu"
        className="absolute top-4 left-4 bg-gray-700 hover:bg-gray-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400 z-10"
      >
        Menu
      </button>
      <ScoreBoard score={score} level={level} targetScore={targetScore} />
      
      <div className="w-full max-w-4xl text-center">
        {renderLevelContent()}
      </div>
      
      {modalInfo && (
        <FeedbackModal 
          isOpen={modalType !== 'none'}
          title={modalInfo.title}
          image={modalInfo.image}
          buttonText={modalInfo.buttonText}
          correctAnswer={modalType === 'second_wrong' ? getCorrectAnswerForModal() : undefined}
          onClose={handleModalClose}
        />
      )}
    </main>
  );
}