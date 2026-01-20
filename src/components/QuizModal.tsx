import { useState } from 'react';
import { Question } from '@/data/curriculum';
import { X, CheckCircle, AlertCircle, ArrowRight } from 'lucide-react';
import { cn } from '@/utils/cn';

interface QuizModalProps {
  questions: Question[];
  onClose: () => void;
  onComplete: (score: number) => void;
}

export function QuizModal({ questions, onClose, onComplete }: QuizModalProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const currentQuestion = questions[currentIndex];

  const handleNext = () => {
    if (selectedOption === null) return;

    const isCorrect = selectedOption === currentQuestion.correctAnswer;
    const newScore = isCorrect ? score + 1 : score;
    setScore(newScore);

    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption(null);
      setShowResult(false);
    } else {
      setIsCompleted(true);
      const finalScore = Math.round((newScore / questions.length) * 100);
      onComplete(finalScore);
    }
  };

  if (isCompleted) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
        <div className="bg-white w-full max-w-md rounded-2xl p-8 text-center shadow-xl animate-in fade-in zoom-in duration-300">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Quiz Completed!</h2>
          <p className="text-slate-600 mb-6">You scored {percentage}% ({score}/{questions.length})</p>
          
          <button
            onClick={onClose}
            className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-colors"
          >
            Continue Learning
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl flex flex-col max-h-[90vh] animate-in fade-in zoom-in duration-200">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <div className="text-sm font-medium text-slate-500">
            Question {currentIndex + 1} of {questions.length}
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="p-8 overflow-y-auto">
          <h3 className="text-xl font-bold text-slate-900 mb-6">
            {currentQuestion.text}
          </h3>
          
          <div className="space-y-3">
            {currentQuestion.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedOption(idx)}
                className={cn(
                  "w-full text-left p-4 rounded-xl border-2 transition-all",
                  selectedOption === idx
                    ? "border-indigo-600 bg-indigo-50 text-indigo-900"
                    : "border-slate-200 hover:border-indigo-200 hover:bg-slate-50 text-slate-700"
                )}
              >
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0",
                    selectedOption === idx
                      ? "border-indigo-600"
                      : "border-slate-300"
                  )}>
                    {selectedOption === idx && <div className="w-3 h-3 bg-indigo-600 rounded-full" />}
                  </div>
                  {option}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="p-6 border-t border-slate-100 bg-slate-50 rounded-b-2xl flex justify-end">
          <button
            onClick={handleNext}
            disabled={selectedOption === null}
            className={cn(
              "px-6 py-3 rounded-xl font-semibold flex items-center gap-2 transition-all",
              selectedOption !== null
                ? "bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200"
                : "bg-slate-200 text-slate-400 cursor-not-allowed"
            )}
          >
            {currentIndex === questions.length - 1 ? 'Finish' : 'Next Question'}
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
