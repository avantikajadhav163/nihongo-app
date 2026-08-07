import React, { useState } from 'react';
import { PracticeQuestion } from '../types';
import { ShieldCheck, CheckCircle2, XCircle, HelpCircle, Volume2, Sparkles, RefreshCw, Award, Mic } from 'lucide-react';
import { speakRomaji } from '../utils/speech';

interface PracticeArenaProps {
  questions: PracticeQuestion[];
  onOpenAiTutorWithPrompt?: (prompt: string) => void;
}

export const PracticeArena: React.FC<PracticeArenaProps> = ({
  questions,
  onOpenAiTutorWithPrompt,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'fillInBlanks' | 'translation' | 'sentenceMaking' | 'speaking'>('fillInBlanks');
  
  // User answers state
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [showResults, setShowResults] = useState<Record<string, boolean>>({});
  const [showHints, setShowHints] = useState<Record<string, boolean>>({});

  const filteredQuestions = questions.filter((q) => q.type === activeSubTab);

  const handleSelectOption = (questionId: string, option: string) => {
    setUserAnswers((prev) => ({ ...prev, [questionId]: option }));
  };

  const handleTextChange = (questionId: string, text: string) => {
    setUserAnswers((prev) => ({ ...prev, [questionId]: text }));
  };

  const handleCheckAnswer = (questionId: string) => {
    setShowResults((prev) => ({ ...prev, [questionId]: true }));
  };

  const handleToggleHint = (questionId: string) => {
    setShowHints((prev) => ({ ...prev, [questionId]: !prev[questionId] }));
  };

  const handleResetSection = () => {
    const updatedUserAnswers = { ...userAnswers };
    const updatedShowResults = { ...showResults };
    filteredQuestions.forEach((q) => {
      delete updatedUserAnswers[q.id];
      delete updatedShowResults[q.id];
    });
    setUserAnswers(updatedUserAnswers);
    setShowResults(updatedShowResults);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-white">JLPT N4 Practice Arena</h2>
            <p className="text-xs text-slate-400">
              Interactive test questions matching JLPT N4 exam difficulty.
            </p>
          </div>
        </div>

        <button
          onClick={handleResetSection}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 border border-slate-700 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" /> Reset Section
        </button>
      </div>

      {/* Sub Tabs */}
      <div className="flex space-x-2 border-b border-slate-800 pb-2 overflow-x-auto scrollbar-none">
        <button
          onClick={() => setActiveSubTab('fillInBlanks')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeSubTab === 'fillInBlanks'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
          }`}
        >
          10 Fill in the Blanks
        </button>

        <button
          onClick={() => setActiveSubTab('translation')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeSubTab === 'translation'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
          }`}
        >
          10 Translation
        </button>

        <button
          onClick={() => setActiveSubTab('sentenceMaking')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeSubTab === 'sentenceMaking'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
          }`}
        >
          10 Sentence Construction
        </button>

        <button
          onClick={() => setActiveSubTab('speaking')}
          className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
            activeSubTab === 'speaking'
              ? 'bg-indigo-600 text-white shadow-md'
              : 'bg-slate-800/80 text-slate-400 hover:text-slate-200'
          }`}
        >
          5 Speaking Practice
        </button>
      </div>

      {/* Question List */}
      <div className="space-y-5">
        {filteredQuestions.map((q, idx) => {
          const userAns = userAnswers[q.id] || '';
          const isChecked = showResults[q.id];
          const isCorrect = userAns.trim().toLowerCase() === q.answer.trim().toLowerCase();

          return (
            <div
              key={q.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-lg"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">
                    Question {idx + 1} • {q.category}
                  </span>
                  <h3 className="text-sm font-bold text-slate-100 font-mono">
                    {q.question}
                  </h3>
                  {q.promptText && (
                    <p className="text-xs text-slate-400 italic">{q.promptText}</p>
                  )}
                </div>

                <button
                  onClick={() => handleToggleHint(q.id)}
                  className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-amber-300 text-xs flex items-center gap-1 cursor-pointer shrink-0"
                  title="Toggle Hint"
                >
                  <HelpCircle className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Hint</span>
                </button>
              </div>

              {/* Hint Box */}
              {showHints[q.id] && (
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200">
                  💡 Hint: {q.promptText || 'Review grammar rule in grammar section.'}
                </div>
              )}

              {/* Input / Options */}
              {q.options ? (
                /* Multiple Choice Options */
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                  {q.options.map((opt) => {
                    const isSelected = userAns === opt;
                    return (
                      <button
                        key={opt}
                        onClick={() => handleSelectOption(q.id, opt)}
                        className={`p-2.5 rounded-xl text-xs font-mono font-semibold border text-center transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-indigo-600 border-indigo-400 text-white shadow'
                            : 'bg-slate-800 border-slate-700/80 text-slate-300 hover:bg-slate-750'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              ) : (
                /* Text Input */
                <div className="pt-1">
                  <input
                    type="text"
                    placeholder="Type answer strictly in Romaji..."
                    value={userAns}
                    onChange={(e) => handleTextChange(q.id, e.target.value)}
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-slate-800 border border-slate-700 text-slate-100 font-mono placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                  />
                </div>
              )}

              {/* Actions & Result */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800/80">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleCheckAnswer(q.id)}
                    className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition-all cursor-pointer"
                  >
                    Check Answer
                  </button>

                  <button
                    onClick={() => speakRomaji(q.answer)}
                    className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-indigo-300 hover:text-white transition-all cursor-pointer"
                    title="Listen Correct Pronunciation"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>

                  {onOpenAiTutorWithPrompt && (
                    <button
                      onClick={() => onOpenAiTutorWithPrompt(`Grade my practice sentence:\nQuestion: ${q.question}\nMy Answer: ${userAns || 'None'}\nCorrect Answer: ${q.answer}`)}
                      className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-purple-600/30 text-purple-300 border border-purple-500/40 text-xs font-semibold hover:bg-purple-600/50 cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" /> AI Grade
                    </button>
                  )}
                </div>

                {/* Answer Feedback */}
                {isChecked && (
                  <div className="flex items-center space-x-2 text-xs">
                    {isCorrect ? (
                      <span className="flex items-center gap-1 text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-1 rounded-lg">
                        <CheckCircle2 className="w-4 h-4" /> Correct!
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-rose-400 font-bold bg-rose-500/10 px-2.5 py-1 rounded-lg">
                        <XCircle className="w-4 h-4" /> Answer: <span className="font-mono">{q.answer}</span>
                      </span>
                    )}
                  </div>
                )}
              </div>

              {/* Explanation */}
              {isChecked && (
                <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700 text-xs text-slate-300">
                  <strong className="text-indigo-300">Explanation:</strong> {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
