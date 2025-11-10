import { useState, useEffect, useRef } from 'react';
import { Question } from '../types/gameTypes';
import { CheckCircle2, XCircle, Flame } from 'lucide-react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

interface QuestionScreenProps {
  question: Question;
  onAnswer: (isCorrect: boolean, timeTaken: number) => void;
  timeLimit: number;
  showFeedback: boolean;
  feedbackMessage: string;
  streak: number;
}

export function QuestionScreen({
  question,
  onAnswer,
  timeLimit,
  showFeedback,
  feedbackMessage,
  streak,
}: QuestionScreenProps) {
  const [selectedOptionIndex, setSelectedOptionIndex] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(timeLimit);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const startTimeRef = useRef(Date.now());

  // Resetear estado cuando la pregunta cambia
  useEffect(() => {
    setSelectedOptionIndex(null);
    setTimeLeft(timeLimit);
    startTimeRef.current = Date.now();

    if (timerRef.current) {
      clearInterval(timerRef.current);
    }

    timerRef.current = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(timerRef.current!);
          if (!showFeedback) { // Solo si no se ha dado feedback ya
            const timeTaken = (Date.now() - startTimeRef.current!) / 1000;
            onAnswer(false, timeTaken); // Tiempo agotado = respuesta incorrecta
          }
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [question, timeLimit, onAnswer, showFeedback]);

  const handleOptionClick = (index: number) => {
    if (selectedOptionIndex === null && !showFeedback) {
      setSelectedOptionIndex(index);
      const isCorrect = index === question.correctAnswerIndex;
      const timeTaken = (Date.now() - startTimeRef.current!) / 1000;
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
      onAnswer(isCorrect, timeTaken);
    }
  };

  const getOptionClass = (index: number) => {
    let baseClass = 'p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 text-left';
    if (selectedOptionIndex === null || !showFeedback) {
      // Antes de responder o mientras se muestra el feedback
      baseClass += ' border-gray-200 hover:border-blue-400 hover:bg-blue-50';
    } else {
      // Después de responder y mostrando feedback
      if (index === question.correctAnswerIndex) {
        baseClass += ' border-green-500 bg-green-50 text-green-800 font-semibold shadow-md';
      } else if (index === selectedOptionIndex) {
        baseClass += ' border-red-500 bg-red-50 text-red-800 font-semibold shadow-md';
      } else {
        baseClass += ' border-gray-200 bg-gray-100 text-gray-500 opacity-70';
      }
    }
    return baseClass;
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <p className="text-lg font-medium text-gray-600 flex items-center gap-2">
          {streak > 0 && (
            <span className="flex items-center gap-1 text-orange-500 font-bold">
              <Flame className="w-5 h-5 fill-orange-300" /> {streak}
            </span>
          )}
        </p>
        <div className="w-16 h-16">
          <CircularProgressbar
            value={(timeLeft / timeLimit) * 100}
            text={`${timeLeft}s`}
            styles={buildStyles({
              pathColor: timeLeft <= 5 ? '#ef4444' : '#4f46e5',
              textColor: timeLeft <= 5 ? '#ef4444' : '#4f46e5',
              trailColor: '#e0e7ff',
              strokeLinecap: 'round',
            })}
          />
        </div>
      </div>

      <h3 className="text-3xl font-extrabold text-gray-900 leading-snug">
        {question.questionText}
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {question.options.map((option, index) => (
          <button
            key={index}
            className={getOptionClass(index)}
            onClick={() => handleOptionClick(index)}
            disabled={selectedOptionIndex !== null || showFeedback}
          >
            <span className="font-medium text-gray-800">{option}</span>
          </button>
        ))}
      </div>

      {showFeedback && (
        <div
          className={`mt-6 p-4 rounded-xl flex items-center gap-3 text-lg font-semibold shadow-lg
            ${selectedOptionIndex === question.correctAnswerIndex
              ? 'bg-green-100 text-green-700 border border-green-300'
              : 'bg-red-100 text-red-700 border border-red-300'
            }`}
        >
          {selectedOptionIndex === question.correctAnswerIndex ? (
            <CheckCircle2 className="w-6 h-6" />
          ) : (
            <XCircle className="w-6 h-6" />
          )}
          {feedbackMessage}
        </div>
      )}
    </div>
  );
}
