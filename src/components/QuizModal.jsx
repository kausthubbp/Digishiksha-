import { useState, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ArrowRight,
  Award,
} from 'lucide-react';
import { calculateQuizResult } from '../lib/digishikshaLogic.js';
import { saveQuizAttempt } from '../lib/supabaseClient.js';

export default function QuizModal({
  resource,
  user,
  onClose,
  onAttemptSaved,
  onViewScores,
}) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [finished, setFinished] = useState(false);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setCurrentIdx(0);
    setSelectedAnswers({});
    setFinished(false);
    setSaving(false);
    setSavedNotice(false);
  }, [resource?.id]);

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!resource || !Array.isArray(resource.quiz) || resource.quiz.length === 0) {
    return null;
  }

  const questions = resource.quiz;
  const currentQuestion = questions[currentIdx];
  const chosenIndex = selectedAnswers[currentIdx];
  const hasAnsweredCurrent = chosenIndex !== undefined;
  const isLastQuestion = currentIdx === questions.length - 1;

  function handleSelectOption(optIndex) {
    if (hasAnsweredCurrent) return;
    setSelectedAnswers((prev) => ({ ...prev, [currentIdx]: optIndex }));
  }

  async function handleNextOrFinish() {
    if (!isLastQuestion) {
      setCurrentIdx((prev) => prev + 1);
      return;
    }

    const answerList = questions.map((_, idx) => selectedAnswers[idx]);
    const result = calculateQuizResult(questions, answerList);
    setFinished(true);

    if (user) {
      setSaving(true);
      try {
        const record = await saveQuizAttempt({
          student_id: user.id,
          student_name: user.name,
          student_class:
            user.role === 'student'
              ? user.classLevel || resource.classLevel
              : resource.classLevel,
          subject: resource.subject,
          chapter_title: resource.title,
          score: result.score,
          total: result.total,
        });
        onAttemptSaved(record);
        setSavedNotice(true);
      } finally {
        setSaving(false);
      }
    }
  }

  function handleRetry() {
    setCurrentIdx(0);
    setSelectedAnswers({});
    setFinished(false);
    setSavedNotice(false);
  }

  const finalResult = finished
    ? calculateQuizResult(
        questions,
        questions.map((_, idx) => selectedAnswers[idx])
      )
    : null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quiz-modal-title"
      className="fixed inset-0 z-50 bg-stone-900/50 backdrop-blur-[1px] flex items-center justify-center p-3 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white border border-stone-200 rounded-xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden shadow-xl">
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-stone-200 bg-[#FFFBF5] flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-stone-600">
              <span className="text-[#EA580C] font-semibold">Class {resource.classLevel}</span>
              {' · '}
              {resource.subject}
              {' · '}
              Chapter Quiz
            </p>
            <h2
              id="quiz-modal-title"
              className="font-display text-lg font-bold text-stone-900 leading-snug mt-0.5"
            >
              {resource.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close quiz"
            className="p-2 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1">
          {!finished ? (
            <div className="space-y-5">
              {/* Progress */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-medium text-stone-600 tabular-nums">
                  <span>
                    Question {currentIdx + 1} of {questions.length}
                  </span>
                  <span>
                    {Math.round(((currentIdx + (hasAnsweredCurrent ? 1 : 0)) / questions.length) * 100)}%
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-stone-100 overflow-hidden">
                  <div
                    className="h-full bg-[#EA580C] transition-all duration-200"
                    style={{
                      width: `${
                        ((currentIdx + (hasAnsweredCurrent ? 1 : 0)) / questions.length) * 100
                      }%`,
                    }}
                  />
                </div>
              </div>

              <h3 className="font-display text-base sm:text-lg font-semibold text-stone-900 leading-snug">
                {currentQuestion.question}
              </h3>

              <div className="space-y-2.5">
                {currentQuestion.options.map((option, optIdx) => {
                  const isSelected = chosenIndex === optIdx;
                  const isCorrect = optIdx === currentQuestion.correctIndex;

                  let buttonStyle =
                    'bg-white border-stone-300 text-stone-800 hover:border-[#F59E0B] hover:bg-amber-50/40';
                  let statusLabel = null;

                  if (hasAnsweredCurrent) {
                    if (isCorrect) {
                      buttonStyle =
                        'bg-emerald-50 border-emerald-500 text-emerald-950 font-medium';
                      statusLabel = (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 shrink-0">
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          <span>Correct</span>
                        </span>
                      );
                    } else if (isSelected && !isCorrect) {
                      buttonStyle = 'bg-red-50 border-red-400 text-red-950';
                      statusLabel = (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-red-800 shrink-0">
                          <XCircle className="w-4 h-4" aria-hidden="true" />
                          <span>Incorrect</span>
                        </span>
                      );
                    } else {
                      buttonStyle = 'bg-stone-50 border-stone-200 text-stone-500';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={hasAnsweredCurrent}
                      onClick={() => handleSelectOption(optIdx)}
                      className={`w-full text-left px-4 py-3 min-h-[46px] rounded-lg border text-sm transition-colors flex items-center justify-between gap-3 ${buttonStyle} ${
                        hasAnsweredCurrent ? 'cursor-default' : 'cursor-pointer'
                      }`}
                    >
                      <span className="flex items-start gap-2.5">
                        <span className="font-semibold text-stone-500 shrink-0">
                          {String.fromCharCode(65 + optIdx)}.
                        </span>
                        <span>{option}</span>
                      </span>
                      {statusLabel}
                    </button>
                  );
                })}
              </div>

              {hasAnsweredCurrent && (
                <div
                  role="status"
                  className={`p-3.5 rounded-lg border text-sm ${
                    chosenIndex === currentQuestion.correctIndex
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                      : 'bg-red-50 border-red-200 text-red-950'
                  }`}
                >
                  <p className="font-semibold">
                    {chosenIndex === currentQuestion.correctIndex
                      ? 'Correct answer'
                      : 'Not quite right'}
                  </p>
                  {currentQuestion.explanation && (
                    <p className="mt-1 text-stone-700 leading-relaxed">
                      {currentQuestion.explanation}
                    </p>
                  )}
                </div>
              )}
            </div>
          ) : (
            <div className="py-4 text-center space-y-5">
              <div className="w-12 h-12 rounded-full bg-amber-100 text-[#EA580C] mx-auto flex items-center justify-center">
                <Award className="w-6 h-6" aria-hidden="true" />
              </div>

              <div className="space-y-1">
                <p className="text-sm font-semibold text-[#EA580C]">
                  {finalResult.status}
                </p>
                <h3 className="font-display text-3xl font-bold text-stone-900 tabular-nums">
                  {finalResult.score} / {finalResult.total} ({finalResult.percentage}%)
                </h3>
                <p className="text-sm text-stone-600">
                  {saving
                    ? 'Saving your quiz score...'
                    : savedNotice
                    ? 'Your score has been recorded in Quiz Scores.'
                    : 'Quiz completed.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleRetry}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg border border-stone-300 bg-white text-stone-800 text-sm font-semibold hover:bg-stone-50 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Retry Quiz</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onViewScores();
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] rounded-lg bg-[#EA580C] text-white text-sm font-semibold hover:bg-[#C2410C] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>View Quiz Scores</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer during quiz */}
        {!finished && (
          <div className="px-5 sm:px-6 py-3.5 border-t border-stone-200 bg-[#FFFBF5] flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 min-h-[40px] rounded-lg border border-stone-300 bg-white text-stone-700 text-sm font-medium hover:bg-stone-50 cursor-pointer"
            >
              Exit
            </button>
            <button
              type="button"
              disabled={!hasAnsweredCurrent}
              onClick={handleNextOrFinish}
              className="inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-lg bg-[#EA580C] text-white text-sm font-semibold hover:bg-[#C2410C] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{isLastQuestion ? 'Finish & See Score' : 'Next Question'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
