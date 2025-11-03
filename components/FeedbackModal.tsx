import React from 'react';

interface FeedbackModalProps {
  isOpen: boolean;
  title: string;
  image: string;
  correctAnswer?: string;
  buttonText: string;
  onClose: () => void;
}

const FeedbackModal: React.FC<FeedbackModalProps> = ({ isOpen, title, image, correctAnswer, buttonText, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4 transition-opacity duration-300">
      <div className="bg-gray-800 rounded-2xl shadow-xl p-6 md:p-8 text-center max-w-sm w-full border border-gray-700 animate-fade-in-up">
        <h2 className="text-3xl font-bold text-white mb-4">{title}</h2>
        <img src={image} alt={title} className="w-48 h-48 mx-auto object-contain rounded-lg mb-4" />
        {correctAnswer && (
          <p className="text-lg text-gray-300 mb-4">
            Correct answer: <span className="font-bold text-green-400">{correctAnswer}</span>
          </p>
        )}
        <button
          onClick={onClose}
          className="w-full bg-cyan-600 text-white font-bold py-3 px-4 rounded-lg text-lg hover:bg-cyan-700 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400"
        >
          {buttonText}
        </button>
      </div>
      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default FeedbackModal;